/*! bot.computer | Copyright 2026 f2i.com | Apache-2.0 | https://github.com/f2i-com/bot/blob/main/THIRD-PARTY-NOTICES.md */
(()=>{var To=e=>{throw TypeError(e)};var qr=(e,t,a)=>t.has(e)||To("Cannot "+a);var yo=(e,t,a)=>t.has(e)?To("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a);var L=(e,t,a)=>(qr(e,t,"access private method"),a);var _e=Math.PI*2,Ua=[{id:"rest",label:"Rest",duration:0},{id:"wave",label:"Wave",duration:3.6},{id:"walk",label:"Walk",duration:1.16},{id:"dance",label:"Dance",duration:2.18},{id:"stretch",label:"Stretch",duration:5.6},{id:"squat",label:"Squat",duration:3.4}],ea=Object.fromEntries(Ua.map(({id:e,duration:t})=>[e,t]));function ta(e,t){let a=e%t/t;return a<0?a+1:a}var $e=(e,t,a=2)=>Math.max(0,Math.cos(_e*(e-t)))**a;function zr(e){let t=ta(e,ea.wave),a=1-.19*$e(t,.79,5),n=a*Math.sin(_e*3*t),r=a*Math.cos(_e*3*t);return{rightArmLift:10+64*a+4*n,rightShoulder:26+6*r,rightArmRoll:28+35*a-7*n,rightElbow:114+10*n,rightWristBend:21*r,rightWristTurn:35*a+9*n,leftArmLift:5+3*a,leftShoulder:-4+2*Math.cos(_e*t),leftElbow:8+4*a,torsoTurn:-4*a+1.7*n,torsoLean:-3.4*a,headTurn:8*a-2.5*n,headTilt:4*a,headNod:3.5*$e(t,.8),rootY:.014*Math.sin(_e*t)}}function $r(e){let t=ta(e,ea.walk),a=Math.cos(_e*t),n=Math.sin(_e*t),r=i=>4+12*$e(i,.105,4)+52*$e(i,.66,2.5),s=i=>3+24*Math.cos(_e*i),l=i=>{let c=-10*$e(i,.01,3)+27*$e(i,.5,3)-7*$e(i,.83,5);return Math.min(43,Math.max(-31,r(i)-s(i)-c))};return{leftHip:s(t),rightHip:s(t+.5),leftKnee:r(t),rightKnee:r(t+.5),leftAnkleFlex:l(t),rightAnkleFlex:l(t+.5),leftShoulder:-18*a-3*n,rightShoulder:18*a+3*n,leftArmLift:4,rightArmLift:4,leftElbow:15-7*a,rightElbow:15+7*a,torsoTurn:5.8*a,torsoPitch:3.2+1.3*Math.cos(2*_e*t),headTurn:-3.1*a,headNod:-2-1.6*Math.cos(2*_e*t),torsoLean:-1.9*n,rootSway:.048*n,groundFeet:1}}function jr(e){let t=ta(e,ea.dance),a=Math.sin(_e*t),n=Math.cos(_e*t),r=.5+.5*Math.cos(2*_e*t-.32),s=Math.sin(_e*t-.19),l=Math.sin(_e*t-.68);return{leftArmLift:43+32*s,rightArmLift:43-32*s,leftShoulder:14-18*n,rightShoulder:14+18*n,leftArmRoll:31+26*s,rightArmRoll:31-26*s,leftElbow:51+31*l,rightElbow:51-31*l,leftHip:9+12*a+5*r,rightHip:9-12*a+5*r,leftHipOut:4+16*$e(t,.25),rightHipOut:4+16*$e(t,.75),leftKnee:8+14*r+22*$e(t,.24),rightKnee:8+14*r+22*$e(t,.74),torsoTurn:13*n,torsoLean:6.7*a,torsoPitch:2+4*r,headTurn:-9*n+3*Math.sin(2*_e*t),headTilt:-4*a,headNod:-2+6*r,leftHipTwist:9*$e(t,.25,3),rightHipTwist:9*$e(t,.75,3),leftAnkleFlex:4+9*r-10*$e(t,.25,3),rightAnkleFlex:4+9*r-10*$e(t,.75,3),rootSway:-.17*a,groundFeet:1}}function Xr(e){let t=ta(e,ea.stretch),a=Math.sin(_e*t+.92),n=.5+.5*a,r=1-n;return{leftArmLift:24+132*n,rightArmLift:24+132*r,leftElbow:50-43*n,rightElbow:50-43*r,leftArmRoll:28+34*n,rightArmRoll:28+34*r,leftShoulder:9-12*n,rightShoulder:9-12*r,leftWristBend:9-16*n,rightWristBend:9-16*r,torsoLean:14*a,torsoPitch:-4,headNod:-9-4*a*a,headTilt:-7*a,headTurn:12*a}}function Jr(e){let t=ta(e,ea.squat),a=.5+.5*Math.cos(_e*t),n=a*a*(3-2*a),r=5+69*n,s=8+91*n;return{leftHip:r,rightHip:r,leftKnee:s,rightKnee:s,leftAnkleFlex:s-r,rightAnkleFlex:s-r,plantFeet:1,torsoPitch:3+23*n,headNod:-2-19*n,leftShoulder:4+62*n,rightShoulder:4+62*n,leftArmLift:4+6*n,rightArmLift:4+6*n,leftElbow:9+12*n,rightElbow:9+12*n}}function Ya(e,t=0){let a=Number.isFinite(t)?t:0;switch(e){case"wave":return zr(a);case"walk":return $r(a);case"dance":return jr(a);case"stretch":return Xr(a);case"squat":return Jr(a);default:return{}}}var va=Ua.filter(({duration:e})=>e>0),Qr={walk:4,dance:2},fo=new Map(va.map(({id:e,duration:t})=>[e,Math.round(t*(Qr[e]||1)*1e3)])),Io=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),Zr=Math.PI*2;function Ca(e){return fo.get(e)||0}function ua(e){let t=Math.max(0,Math.min(e,1));return t*t*(3-2*t)}function So(e,t,a,n){if(!fo.has(t))return;let r=bo(e,a);e.bodyMotion={id:t,start:a,end:a+n,from:r}}function bo(e,t,a=Io?.matches){let n=e?.bodyMotion;if(!n||t<n.start||t>=n.end)return null;let r=t-n.start,s=n.end-t,l=Ya(n.id,a?.2:r/1e3);if(a)return l;let i=n.id==="wave",c=ua(i?(r-50)/260:r/180),u=ua(s/(i?310:240));for(let d of Object.keys(l))l[d]*=i&&d==="rightElbow"?ua(s/140):u;if(n.id==="walk"){let d=r/(n.end-n.start),o=Zr*d;l.rootX=.56*(1-Math.cos(o)),l.rootZ=.56*Math.sin(o),l.rootYaw=360*d}if(c<1){let d=n.from||{};for(let o of new Set([...Object.keys(d),...Object.keys(l)])){let f=d[o]||0,g=(l[o]||0)-f;o==="rootYaw"&&(g-=360*Math.round(g/360)),l[o]=f+g*(i&&o==="rightElbow"?ua(r/140):c)}}return l}function Ho(e,t,a=Io?.matches){let n=e.guideTravel;if(n){let s=Ya("walk",a?.2:n.elapsed*1.28);for(let l of Object.keys(s))s[l]*=n.stride;return s.rootYaw=n.facing*(68-44*n.point),s}let r=bo(e,t,a);return!e.tourPointing||!e.guideDirection?r:{...r,rootX:0,rootZ:0,rootYaw:24*e.guideDirection.x}}function No(e,t){let a=e.guideDirection;if(!a)return null;let n=e.tourPointing||e.guideTravel;if(!n&&(t||["thumbsup","think","shrug"].includes(e.emote)))return null;let r=Math.atan2(-a.y,Math.abs(a.x));return{side:a.x<0?-1:1,elevation:Math.max(n?-1.5:-.95,Math.min(n?1.5:1.12,r)),weight:e.guideTravel?.point??1}}function Ro(e){let t=e?.x||0;return Math.sign(t)*Math.min(1,Math.max(0,(Math.abs(t)-.25)/.6))}var Lo=[{id:"side_sweep",label:"Studio Side-Sweep"},{id:"long_waves",label:"Long Flowing Waves"},{id:"sleek_bob",label:"Sleek Concierge Bob"},{id:"quiff",label:"Textured Quiff"},{id:"curly_halo",label:"Curly Crown"},{id:"pixie",label:"Modern Pixie Crop"},{id:"updo_bun",label:"Poised High Bun"},{id:"shoulder_lob",label:"Shoulder Lob"},{id:"long_straight",label:"Long & Straight"},{id:"ponytail",label:"Ponytail"},{id:"afro",label:"Afro"},{id:"braids",label:"Twin Braids"},{id:"pigtails",label:"Pigtails"},{id:"space_buns",label:"Space Buns"},{id:"mohawk",label:"Mohawk"},{id:"buzz",label:"Clean Buzz Fade"},{id:"none",label:"Smooth / Bald"}],Da=[{id:"blazer",label:"Concierge Blazer"},{id:"suit_tie",label:"Executive Suit & Tie"},{id:"sweater",label:"Studio Crewneck"},{id:"turtleneck",label:"Architect Turtleneck"},{id:"hoodie",label:"Startup Hoodie"},{id:"vest",label:"Support Vest & Shirt"},{id:"polo",label:"Polo Shirt"},{id:"scoop",label:"Scoop-Neck Top"},{id:"apron",label:"Barista Apron"},{id:"tee",label:"Graphic Tee"},{id:"shirt",label:"Button-Up Shirt"},{id:"cardigan",label:"Cozy Cardigan"},{id:"jacket",label:"Zip Jacket"},{id:"rugby_shirt",label:"Striped Rugby Shirt"},{id:"field_overshirt",label:"Field Overshirt"},{id:"track_jacket",label:"Track Jacket"},{id:"cyber",label:"Android Chassis"}],Mo=[{id:"none",label:"None"},{id:"classic",label:"Studio Frames"},{id:"round",label:"Round Wire"},{id:"bold",label:"Bold Horn-Rim"},{id:"cat_eye",label:"Cat-Eye"},{id:"aviator",label:"Aviators"},{id:"shades",label:"Tinted Shades"},{id:"visor",label:"Holo Visor"}];var ko=[{id:"none",label:"None"},{id:"beanie",label:"Beanie"},{id:"cap",label:"Cap"},{id:"headband",label:"Headband"},{id:"beret",label:"Beret"},{id:"headphones",label:"Headphones"},{id:"headscarf",label:"Headscarf"},{id:"bow",label:"Hair Bow"},{id:"flower",label:"Flower"},{id:"tiara",label:"Tiara"},{id:"fedora",label:"Fedora"},{id:"chef",label:"Chef's Hat"}];var Ls=[{id:"wave",label:"Wave"},{id:"smile",label:"Smile"},{id:"wink",label:"Wink"},{id:"nod",label:"Nod"},{id:"shake",label:"Shake head"},{id:"laugh",label:"Laugh"},{id:"think",label:"Think"},{id:"surprised",label:"Surprised"},{id:"shrug",label:"Shrug"},{id:"thumbsup",label:"Thumbs up"},{id:"tilt",label:"Tilt head"},{id:"bow",label:"Bow"},...va.filter(({id:e})=>e!=="wave").map(({id:e,label:t})=>({id:e,label:t})),{id:"rest",label:"Rest"}],Ea={framing:"half",stageShape:"card",bgStyle:"studio_dark",bgColor:"#141b2d",bgAccent:"#2b6cb0",haloGlow:!0,bodyScale:1,headScale:1,neckLength:1,neckWidth:.95,shoulderWidth:.96,shoulderSlope:.08,chestWidth:.94,waistWidth:.8,hipWidth:.94,torsoLength:1,armThickness:.94,posture:"welcoming",genderStyle:"feminine",headWidth:.97,headHeight:1,cheekboneWidth:1.02,jawWidth:.9,chinLength:0,chinRoundness:.65,earSize:1,earStyle:"human",skinColor:"#f1c6b0",blushIntensity:.24,synthFinish:0,eyeSize:1.04,eyeSpacing:1,eyeTilt:.06,irisColor:"#3b82a6",lashStyle:"lush",browThickness:.92,browArch:.22,noseLength:1,noseWidth:.96,mouthWidth:.98,lipFullness:1.08,lipColor:"#d6687c",hairStyle:"long_waves",hairColor:"#3c2734",hairHighlight:"#7b546c",facialHair:"none",outfitStyle:"blazer",outfitPrimary:"#1e2f4d",outfitSecondary:"#f4f6fb",outfitAccent:"#38bdf8",glasses:"none",glassesColor:"#1f2430",headsetMic:!0,nameBadge:!0,restSmile:0,browMood:0,eyeOpen:0,freckles:0,eyeshadow:0,eyeshadowColor:"#7a5c8f",browColor:"",earrings:"none",earringColor:"#e6c35c",headwear:"none",headwearColor:"#b4452f",neckwear:"none",neckwearColor:"#d9a441",fringe:!1,ageLines:0,beautyMark:!1,dimples:0,eyeliner:0,noseStud:!1,irisColor2:"",brooch:"none",broochColor:"#e6c35c"};function P(e,t,a){return Math.max(t,Math.min(a,e))}function Se(e,t=[230,180,155]){let a=String(e||"").trim().replace(/^#/,"");if(a.length===3){let n=parseInt(a[0]+a[0],16),r=parseInt(a[1]+a[1],16),s=parseInt(a[2]+a[2],16);return Number.isFinite(n+r+s)?[n,r,s]:t}if(a.length>=6){let n=parseInt(a.slice(0,2),16),r=parseInt(a.slice(2,4),16),s=parseInt(a.slice(4,6),16);return Number.isFinite(n+r+s)?[n,r,s]:t}return t}function A([e,t,a],n=1){let r=P(Math.round(e),0,255),s=P(Math.round(t),0,255),l=P(Math.round(a),0,255);return n>=.999?`rgb(${r}, ${s}, ${l})`:`rgba(${r}, ${s}, ${l}, ${n.toFixed(3)})`}function C([e,t,a],n,r=0){return[e*n+r*14,t*n-Math.abs(r)*4,a*n-r*10]}function me(e,t,a){return[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a]}function Uo(){return{jaw:.045,tH:.46,tF:.5,tTip:.16,lipR:.04,lipS:.08,lipC:.2,velum:0,energy:0,voicing:0,noise:0,f0:160,f1:500,f2:1500,f3:2500,pitchSt:0,phone:"",ipa:"",word:"",glotPhase:0,wavePhase:0,lastTickMs:0,blinkStartMs:-1e3,nextBlinkMs:1600,saccadeX:0,saccadeY:0,nextSaccadeMs:1100,lookX:0,lookY:0,emote:"",emoteUntilMs:0,bodyMotion:null,mood:"",idleLife:!0,nextIdleMs:0,x:Object.fromEntries(Yo.map(e=>[e,0]))}}var Yo=["smile","frown","browUp","browIn","eyeWide","mouthO","wink","nod","shake","tilt","bow","bounce","shrug","think","laugh","gazeX","gazeY","shut","thumbUp"],xr=new Set(["browIn","eyeWide","tilt","gazeX","gazeY"]),ma={smile:{smile:.85,browUp:.3,eyeWide:-.12},wave:{smile:.75,browUp:.3},walk:{smile:.3},dance:{smile:.8,browUp:.25},stretch:{eyeWide:-.12},squat:{browIn:-.15},wink:{smile:.7,wink:1,tilt:.3},nod:{nod:1,smile:.3},shake:{shake:1,browIn:.25},laugh:{smile:1,eyeWide:-.6,browUp:.35,bounce:1,laugh:1},think:{think:1,browIn:-.3,tilt:-.7,gazeX:-.55,gazeY:-.55},surprised:{browUp:1,eyeWide:.9,mouthO:.75},shrug:{shrug:1,browUp:.7,tilt:.45,frown:.2},tilt:{tilt:1,smile:.3},bow:{bow:1,smile:.3},thumbsup:{smile:.8,browUp:.35,thumbUp:1},lookleft:{gazeX:-.95},lookright:{gazeX:.95},lookup:{gazeY:-.85,browUp:.3},lookdown:{gazeY:.85},chuckle:{smile:.8,eyeWide:-.35,browUp:.2,bounce:.45,laugh:.5},giggle:{smile:.9,eyeWide:-.5,tilt:.35,bounce:.7,laugh:.6},guffaw:{smile:1,shut:.7,browUp:.5,bounce:1,laugh:1},nervous:{smile:.4,browIn:.7,gazeX:.5,bounce:.3,laugh:.4},evil:{smile:.75,browIn:-.95,eyeWide:-.3,bounce:.45,laugh:.7,tilt:-.3},sigh:{browIn:.5,eyeWide:-.35,bow:.3,frown:.2},yawn:{shut:.85,browUp:.55,tilt:.3,mouthO:.9},sniff:{browIn:.6,frown:.3,eyeWide:-.2},pant:{bounce:.6,mouthO:.35,browIn:.3},phew:{browUp:.6,smile:.4,eyeWide:-.25},worried:{browIn:.85,eyeWide:.6,mouthO:.35},puzzled:{browUp:.7,tilt:.55,browIn:.3},aha:{browUp:.8,smile:.7,eyeWide:.3},ooh:{browUp:.7,mouthO:.6,eyeWide:.4},aww:{smile:.7,browIn:.6,tilt:.5,eyeWide:-.2},relief:{smile:.5,eyeWide:-.45,browUp:.2},disgust:{browIn:-.6,frown:.75,eyeWide:-.45,tilt:-.3},hum:{smile:.4,eyeWide:-.35,tilt:.35},groan:{frown:.6,browIn:.5,eyeWide:-.55,tilt:-.3},scream:{browUp:1,eyeWide:1,mouthO:1},cry:{browIn:.95,frown:.9,shut:.55,bow:.25},shush:{browUp:.35,eyeWide:.25,mouthO:.5},psst:{gazeX:-.6,tilt:-.35,browUp:.35},tsk:{shake:.55,browIn:-.45},kiss:{mouthO:.85,shut:.6,smile:.2},shiver:{bounce:.85,browIn:.5,shrug:.7},angry:{browIn:-1,frown:.5,eyeWide:-.3},raspberry:{shut:.5,mouthO:.4,tilt:.3},whistle:{mouthO:.7,browUp:.45},cough:{bow:.35,shut:.6,bounce:.3},hiccup:{bounce:.9,browUp:.6,eyeWide:.45},sneeze:{shut:1,bow:.55,browIn:.4},sleep:{shut:1,tilt:.5,bow:.2},idle_tilt_left:{tilt:-.42},idle_tilt_right:{tilt:.42,smile:.2},idle_smile:{smile:.5,browUp:.15},idle_brows:{browUp:.55},idle_glance_left:{gazeX:-.6,gazeY:-.1},idle_glance_right:{gazeX:.6,gazeY:-.1},happy:{smile:.7,browUp:.22},excited:{smile:.9,browUp:.65,eyeWide:.3},calm:{smile:.22,eyeWide:-.1},sad:{browIn:.9,frown:.85,eyeWide:-.2,bow:.15,gazeY:.3},serious:{browIn:-.75,eyeWide:-.12}},en={happy:"smile",grin:"smile",yes:"nod",no:"shake",cackle:"laugh",hoho:"laugh",snicker:"chuckle",hehe:"giggle",gasp:"surprised",hmm:"think",um:"think",uh:"think",mm:"relief",ahh:"relief",mhm:"nod","uh-huh":"nod","uh-uh":"shake","uh-oh":"worried",huh:"puzzled",oh:"ooh",ugh:"disgust",eww:"disgust",sob:"cry",whimper:"cry",shh:"shush",brr:"shiver",grr:"angry",fweet:"whistle",ahem:"cough",snore:"sleep"},vo={smile:1900,wink:750,nod:1e3,shake:1150,laugh:1700,think:2e3,surprised:1500,shrug:1500,tilt:1500,bow:1300,thumbsup:1900,lookleft:1300,lookright:1300,lookup:1300,lookdown:1300,sad:2400,serious:2e3,excited:1800,calm:1800},wo=[["idle_tilt_left",1500],["idle_tilt_right",1500],["idle_smile",1700],["idle_brows",800],["idle_glance_left",1100],["idle_glance_right",1100]];function Ct(e,t,a,n=performance.now()){if(!e||!t)return;let r=String(t).toLowerCase(),s=en[r]||r;if(s==="rest"){e.bodyMotion=null,e.emote="",e.emoteUntilMs=n,e.nextIdleMs=0;return}if(s==="blink"){e.blinkStartMs=n;return}if(!Object.prototype.hasOwnProperty.call(ma,s))return;e.emote=s;let l=a>0?a:Ca(s)||vo[s]||1800;e.emoteUntilMs=n+l,So(e,s,n,l)}function Dt(e,t){if(!e)return;let a=String(t||"").toLowerCase();e.mood=Object.prototype.hasOwnProperty.call(ma,a)?a:""}function Co(e,t,a=0){let n=e?.words||[],r=n.length,s=e?.duration||0,l=0,i=(t||[]).map(c=>{if(c.sound){let o=`[${c.name}]`;for(let f=l;f<r;f++){let g=n[f];if(g.word===o)return l=f+1,{...c,t:Math.max(0,g.start-.04),ms:Math.max(350,(g.end-g.start)*1e3+120)}}}let u=c.word||0;a>0&&r>0&&a!==r&&(u=Math.round(u/a*r));let d=0;return r>0&&u>0&&(d=u>=r?Math.max(0,s-.3):Math.max(0,n[u].start-.08)),{...c,t:d}});return i.sort((c,u)=>c.t-u.t),{items:i,next:0}}function Do(e,t=.34){let a=(e||[]).slice().sort((i,c)=>(i.word||0)-(c.word||0)),n=new Map,r=-1,s=0;return{items:a.map(i=>{let c=i.word||0;(c!==r||i.name==="rest")&&n.clear(),r=c;let u=c*t+(i.pauseMs||0)/1e3+s;if(i.type==="action"&&i.name!=="rest"){let d=Ca(i.name),o=d?"body":i.name==="blink"?"eyes":"expression",f=n.get(o)||0;f>u&&(s+=f-u,u=f);let g=i.ms||d||vo[i.name]||(i.name==="blink"?145:1800);n.set(o,u+g/1e3)}return{...i,t:u}}),next:0}}function ga(e,t,a,n=performance.now()){if(t)for(;t.next<t.items.length&&t.items[t.next].t<=a;){let r=t.items[t.next++];r.type==="mood"?Dt(e,r.name):Ct(e,r.name,r.ms,n)}}function Po(e,t,a=150){if(!e||!e.visemes||!e.visemes.length)return null;let n=e.visemeFields&&e.visemeFields.length||9,r=e.visemeRate||200,s=Math.floor(e.visemes.length/n);if(s<=0)return null;let l=P(t*r,0,s-1),i=Math.floor(l),c=Math.min(s-1,i+1),u=l-i,d=e.visemes,o=i*n,f=c*n,g=(b,y)=>b+(y-b)*u,H={jaw:g(d[o],d[f]),tH:g(d[o+1],d[f+1]),tF:g(d[o+2],d[f+2]),tTip:g(d[o+3],d[f+3]),lipR:g(d[o+4],d[f+4]),lipS:g(d[o+5],d[f+5]),lipC:g(d[o+6],d[f+6]),velum:g(d[o+7],d[f+7]),energy:g(d[o+8],d[f+8]),f0:a,f1:500,f2:1500,f3:2500,voicing:0,noise:0,phone:"",ipa:"",word:""};if(e.acoustics&&e.acoustics.length>=6){let b=e.acousticFields&&e.acousticFields.length||6,y=e.acoustics,I=i*b,w=c*b;w+5<y.length&&(H.f0=g(y[I],y[w]),H.f1=g(y[I+1],y[w+1]),H.f2=g(y[I+2],y[w+2]),H.f3=g(y[I+3],y[w+3]),H.voicing=g(y[I+4],y[w+4]),H.noise=g(y[I+5],y[w+5]))}else H.voicing=H.energy;if(e.phones)for(let b=0;b<e.phones.length;b++){let y=e.phones[b];if(t>=y.start&&t<y.end){H.phone=y.phone,H.ipa=y.ipa;break}}if(e.words)for(let b=0;b<e.words.length;b++){let y=e.words[b];if(t>=y.start&&t<y.end){H.word=y.word;break}}if(e.segments&&e.segments.length){let b=e.segments[0];for(let y=0;y<e.segments.length;y++){let I=e.segments[y];if(t>=I.start&&t<=I.end){b=I;break}t>=I.start&&(b=I)}H.segPitch=b.pitchHz}return H}function Go(e,t,a,n=null,r=160){let s=e.lastTickMs>0?Math.min(.05,(t-e.lastTickMs)/1e3):.016;if(e.lastTickMs=t,e.emote&&t>e.emoteUntilMs&&(e.emote=""),e.idleLife!==!1){if(a||e.emote&&!e.emote.startsWith("idle_")||!e.nextIdleMs)e.nextIdleMs=t+5e3+Math.random()*7e3;else if(!e.emote&&t>=e.nextIdleMs){let[j,B]=wo[Math.floor(Math.random()*wo.length)];e.emote=j,e.emoteUntilMs=t+B,e.nextIdleMs=t+B+6e3+Math.random()*9e3}}else e.nextIdleMs=0,e.emote.startsWith("idle_")&&(e.emote="");let l=e.emote?ma[e.emote]:null,i=e.mood?ma[e.mood]:null,c=e.x,u=1-Math.exp(-s*13);for(let j of Yo){let B=0;l&&l[j]!==void 0?B=l[j]:i&&i[j]!==void 0&&(B=i[j]*.7),c[j]+=(B-c[j])*u,!xr.has(j)&&c[j]<5e-4&&(c[j]=0)}let d=.5+.5*Math.sin(t*.0019),o=.09+c.smile*.3,f=c.laugh*(.2+.14*Math.abs(Math.sin(t*.019))),g=a||{jaw:.038+.012*d+c.mouthO*.3+f,tH:.46,tF:.5,tTip:.16,lipR:.03+c.mouthO*.5,lipS:o,lipC:.22*(1-Math.max(c.mouthO,c.laugh)),velum:0,energy:0,voicing:0,noise:0,f0:r,f1:500,f2:1500,f3:2500,phone:"",ipa:"",word:""},H=1-Math.exp(-s*(a?38:10)),b=1-Math.exp(-s*(a?22:7.5));e.jaw+=(g.jaw-e.jaw)*H,e.tH+=(g.tH-e.tH)*H,e.tF+=(g.tF-e.tF)*H,e.tTip+=(g.tTip-e.tTip)*H,e.lipR+=(g.lipR-e.lipR)*H,e.lipS+=(Math.max(g.lipS,c.smile*.3)-e.lipS)*H,e.lipC+=(g.lipC-e.lipC)*H,e.velum+=(g.velum-e.velum)*b,e.energy+=(g.energy-e.energy)*H,e.voicing+=(g.voicing-e.voicing)*H,e.noise+=(g.noise-e.noise)*H,e.f0+=(g.f0-e.f0)*b,e.f1+=(g.f1-e.f1)*b,e.f2+=(g.f2-e.f2)*b,e.f3+=(g.f3-e.f3)*b,e.phone=g.phone||"",e.ipa=g.ipa||"",e.word=g.word||"";let y=a?.segPitch||r||150,I=e.voicing>.12?12*Math.log2(Math.max(50,e.f0)/Math.max(50,y)):0;e.pitchSt+=(P(I,-6,9)-e.pitchSt)*b,e.glotPhase=(e.glotPhase+s*(6+e.f0*.055))%1,e.wavePhase=(e.wavePhase+s*(1.7+e.energy*1.4))%1,t>=e.nextBlinkMs&&(e.blinkStartMs=t,e.nextBlinkMs=t+2500+Math.random()*3100),t>=e.nextSaccadeMs&&(e.saccadeX=(Math.random()-.5)*.24,e.saccadeY=(Math.random()-.5)*.16,e.nextSaccadeMs=t+1200+Math.random()*2200);let w=e.saccadeX,K=e.saccadeY;n&&n.active&&(w=P(n.nx,-1,1)*.92+e.saccadeX*.22,K=P(n.ny,-1,1)*.85+e.saccadeY*.22);let W=Math.min(1,Math.abs(c.gazeX)+Math.abs(c.gazeY));W>.02&&(w+=(c.gazeX-w)*W,K+=(c.gazeY-K)*W);let _=1-Math.exp(-s*8.5);e.lookX+=(w-e.lookX)*_,e.lookY+=(K-e.lookY)*_}function Bo(e,t,a){let n=a.framing||"half",r=240,s=240,l=18;if(n==="bust")r=205,s=210,l=6;else if(n==="half"){r=265,s=290;let o=(a.headHeight??1)*(a.headScale??1),f=["quiff","updo_bun","space_buns","mohawk","afro","curly_halo"].includes(a.hairStyle);l=a.headwear&&a.headwear!=="none"||f?46:46+P(17-(o-1)*90,0,22)}else r=290,s=340,l=68;let i=P(Number(a.bodyScale)||1,.78,1.24),c=Math.min(e/r,t/s)*i,u=e*.5,d=t*.5-l*c+(n==="bust"?10*c:8*c);return{cx:u,cy:d,scale:c,framing:n}}function Ko(e){let t=e.genderStyle==="feminine",a=e.genderStyle==="masculine",n=P(Number(e.headScale)||1,.82,1.25),r=(t?50.5:a?54:52.2)*P(e.headWidth??1,.76,1.28)*n,s=66*P(e.headHeight??1,.82,1.22)*n,l=r*P(e.cheekboneWidth??1,.82,1.24),i=(t?36.5:a?43.5:40)*P(e.jawWidth??1,.7,1.32)*n,c=(55+(e.chinLength??0)*22)*n,u=(t?16.8:a?21.5:19)*P(e.neckWidth??1,.68,1.38),d=34*P(e.neckLength??1,.72,1.4),o=44+d,f=(t?68:a?82:75)*P(e.shoulderWidth??1,.68,1.45),g=13+P(e.shoulderSlope??.08,-.4,.5)*24,H=128*P(e.torsoLength??1,.78,1.32),b=(t?52:a?62:57)*P(e.chestWidth??1,.68,1.42),y=(t?41:a?53:47)*P(e.waistWidth??1,.55,1.42),I=(t?55:a?56:55)*P(e.hipWidth??1,.68,1.42),w=(t?14.5:a?18:16.2)*P(e.armThickness??1,.68,1.45);return{isFem:t,isMasc:a,headScale:n,headW:r,headH:s,cheekW:l,jawW:i,chinBaseY:c,neckHalfW:u,neckLen:d,shoulderY:o,shoulderHalfW:f,shoulderDrop:g,torsoLen:H,chestHalfW:b,waistHalfW:y,hipHalfW:I,armThick:w}}function tn(e,t,a){let{cx:n,cy:r,scale:s}=Bo(e,t,a),l=Ko(a),i=(u,d)=>({x:n+u*s,y:r+d*s}),c=[{id:"crown",label:"Head Height",...i(0,-l.headH-6),axis:"y",apply(u,d,o){return{headHeight:P((o.headHeight??1)-d/s*.009,.82,1.22)}}},{id:"temple",label:"Head Width",...i(l.headW+4,-18*l.headScale),axis:"x",mirrorX:n-(l.headW+4)*s,apply(u,d,o){return{headWidth:P((o.headWidth??1)+u/s*.012,.78,1.25)}}},{id:"jaw",label:"Jaw Width",...i(l.jawW+3,34*l.headScale),axis:"x",mirrorX:n-(l.jawW+3)*s,apply(u,d,o){return{jawWidth:P((o.jawWidth??1)+u/s*.014,.72,1.28)}}},{id:"chin",label:"Chin Length & Shape",...i(0,l.chinBaseY+4),axis:"xy",apply(u,d,o){return{chinLength:P((o.chinLength??0)+d/s*.018,-.35,.45),chinRoundness:P((o.chinRoundness??.65)+u/s*.015,.05,1)}}},{id:"eyes",label:"Eye Spacing & Size",...i(22*(a.eyeSpacing??1)*l.headScale+10,-12*l.headScale),axis:"xy",apply(u,d,o){return{eyeSpacing:P((o.eyeSpacing??1)+u/s*.016,.8,1.24),eyeSize:P((o.eyeSize??1)-d/s*.018,.75,1.38)}}},{id:"mouth",label:"Mouth Width & Lips",...i(21*(a.mouthWidth??1)*l.headScale+4,31*l.headScale),axis:"xy",apply(u,d,o){return{mouthWidth:P((o.mouthWidth??1)+u/s*.018,.76,1.3),lipFullness:P((o.lipFullness??1)+d/s*.022,.65,1.5)}}},{id:"neck",label:"Neck Width & Length",...i(l.neckHalfW+3,44+l.neckLen*.48),axis:"xy",mirrorX:n-(l.neckHalfW+3)*s,apply(u,d,o){return{neckWidth:P((o.neckWidth??1)+u/s*.018,.7,1.35),neckLength:P((o.neckLength??1)+d/s*.015,.75,1.35)}}},{id:"shoulder",label:"Shoulders (Width & Slope)",...i(l.shoulderHalfW,l.shoulderY+l.shoulderDrop),axis:"xy",mirrorX:n-l.shoulderHalfW*s,apply(u,d,o){return{shoulderWidth:P((o.shoulderWidth??1)+u/s*.01,.7,1.42),shoulderSlope:P((o.shoulderSlope??.08)+d/s*.014,-.35,.45)}}}];return c.push({id:"brow",label:"Brow Arch & Thickness",...i(-(21.5*(a.eyeSpacing??1)*l.headScale+6),-(27+(a.browArch??.2)*9)*l.headScale),axis:"xy",apply(u,d,o){return{browArch:P((o.browArch??.2)-d/s*.03,-.2,.55),browThickness:P((o.browThickness??1)-u/s*.03,.5,1.6)}}},{id:"nose",label:"Nose Length & Width",...i(-9.5*(a.noseWidth??1)*l.headScale,10.2*(a.noseLength??1)*l.headScale),axis:"xy",apply(u,d,o){return{noseWidth:P((o.noseWidth??1)-u/s*.03,.74,1.32),noseLength:P((o.noseLength??1)+d/s*.03,.78,1.26)}}}),a.framing!=="bust"&&c.push({id:"hips",label:"Hip Width",...i(l.hipHalfW,l.shoulderY+l.torsoLen*1.06),axis:"x",mirrorX:n-l.hipHalfW*s,apply(u,d,o){return{hipWidth:P((o.hipWidth??1)+u/s*.013,.7,1.38)}}},{id:"chest",label:"Chest / Bust Width",...i(l.chestHalfW,l.shoulderY+l.torsoLen*.34),axis:"x",mirrorX:n-l.chestHalfW*s,apply(u,d,o){return{chestWidth:P((o.chestWidth??1)+u/s*.012,.7,1.38)}}},{id:"waist",label:"Waist Taper & Torso Length",...i(l.waistHalfW,l.shoulderY+l.torsoLen*.7),axis:"xy",mirrorX:n-l.waistHalfW*s,apply(u,d,o){return{waistWidth:P((o.waistWidth??1)+u/s*.013,.58,1.38),torsoLength:P((o.torsoLength??1)+d/s*.008,.8,1.28)}}},{id:"arm",label:"Arm Build",...i(l.shoulderHalfW+l.armThick*.78,l.shoulderY+l.shoulderDrop+l.torsoLen*.42),axis:"x",mirrorX:n-(l.shoulderHalfW+l.armThick*.78)*s,apply(u,d,o){return{armThickness:P((o.armThickness??1)+u/s*.022,.7,1.4)}}}),c.filter(u=>u.y>10&&u.y<t-10)}var Wo=[[-4,1.5,.7],[5,2.5,.65],[-9,3.5,.75],[10,4,.7],[.5,4.5,.6],[-15,4.5,.8],[16,5.5,.75],[-20,6.5,.7],[21,7,.7],[-12,8,.65],[13,9,.7],[-25,9.5,.75],[26,10,.7],[-18,11,.6],[19,11.5,.65],[-6,6.5,.55],[7,7.5,.6],[-23,13,.6],[24,13.5,.6],[-29,8,.6],[30,8.5,.6],[-14,13.5,.55],[15,14,.55],[-2,0,.55],[2.5,8.5,.5],[-27,5,.55],[28,5.5,.55],[-10,11.5,.5],[11,12.5,.5],[-21,3,.55]];function an(e,t,a,n,r){let s=n.framing==="cutout"?"cutout":n.stageShape||"card",l=2;if(e.beginPath(),s==="circle"){let o=Math.min(t,a)*.5-l;e.arc(t*.5,a*.5,Math.max(10,o),0,Math.PI*2)}else if(s==="arch"){let o=t-l*2,f=a-l*2,g=o*.5;e.moveTo(l,l+g),e.arc(t*.5,l+g,g,Math.PI,0),e.lineTo(l+o,l+f-18),e.quadraticCurveTo(l+o,l+f,l+o-18,l+f),e.lineTo(l+18,l+f),e.quadraticCurveTo(l,l+f,l,l+f-18),e.closePath()}else s==="card"?e.roundRect(l,l,t-l*2,a-l*2,Math.min(26,t*.08)):e.rect(0,0,t,a);if(e.clip(),s==="cutout"||n.bgStyle==="transparent")return;let i="#162033",c="#0b101b",u="rgba(56, 189, 248, 0.22)";switch(n.bgStyle){case"warm_cream":i="#f6efe4",c="#e3d8c6",u="rgba(217, 119, 6, 0.16)";break;case"sky_glass":i="#dcebfa",c="#b8d2ef",u="rgba(37, 99, 235, 0.18)";break;case"emerald_mist":i="#132a28",c="#091515",u="rgba(45, 212, 191, 0.22)";break;case"sunset":i="#3a2234",c="#1b121c",u="rgba(251, 146, 60, 0.24)";break;case"violet_haze":i="#2a2146",c="#120e22",u="rgba(167, 139, 250, 0.26)";break;case"mint_fresh":i="#e2f4ec",c="#bfe3d3",u="rgba(16, 185, 129, 0.18)";break;case"graphite":i="#3a3f4a",c="#1c1f26",u="rgba(226, 232, 240, 0.16)";break;case"custom":{let o=Se(n.bgColor,[22,32,51]);i=A(C(o,1.18)),c=A(C(o,.68));let f=Se(n.bgAccent,[56,189,248]);u=A(f,.25);break}default:break}let d=e.createLinearGradient(0,0,0,a);if(d.addColorStop(0,i),d.addColorStop(1,c),e.fillStyle=d,e.fillRect(0,0,t,a),n.haloGlow!==!1){let o=1+r.voicing*.28+r.energy*.18,f=Math.min(t,a)*.46*o,g=e.createRadialGradient(t*.5,a*.42,f*.08,t*.5,a*.42,f);g.addColorStop(0,u),g.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=g,e.fillRect(0,0,t,a)}}function It(e,t,a,n,r,s,l,i,c){let u=a.x-t.x,d=a.y-t.y,o=Math.hypot(u,d);e.save(),e.translate(t.x,t.y),e.rotate(Math.atan2(-u,d));let f=d>=0?1:-1,g=e.createLinearGradient(-f*n,0,f*n,0);g.addColorStop(0,s),g.addColorStop(.42,l),g.addColorStop(1,i),e.fillStyle=g,e.beginPath(),e.moveTo(-n,0),e.bezierCurveTo(-n,-n*1.3,n,-n*1.3,n,0),e.bezierCurveTo(n*1.04,o*.33,r,o*.8,r,o),e.quadraticCurveTo(0,o+r*.95,-r,o),e.bezierCurveTo(-r,o*.82,-n*1.03,o*.37,-n,0),e.closePath(),e.fill(),c&&(e.fillStyle=c,e.beginPath(),e.moveTo(-r,o-4),e.quadraticCurveTo(0,o-1,r,o-4),e.lineTo(r,o),e.quadraticCurveTo(0,o+r*.65,-r,o),e.closePath(),e.fill()),e.restore()}function on(e,t,a,n,r,s,l,i,c){e.save(),e.translate(t.x,t.y),e.rotate(a),e.scale(r*n,n);let u=e.createLinearGradient(-7,0,9,14);if(u.addColorStop(0,l),u.addColorStop(.58,i),u.addColorStop(1,c),e.fillStyle=u,e.strokeStyle=u,e.lineCap="round",s==="wave"){for(let[d,o,f]of[[-5,-8,21],[-1.6,-2.4,25],[2.3,3.4,24],[5.4,8.4,19]])e.lineWidth=3.8,e.beginPath(),e.moveTo(d,11),e.quadraticCurveTo((d+o)/2,18,o,f),e.stroke();e.lineWidth=4.6,e.beginPath(),e.moveTo(4,6),e.quadraticCurveTo(9,7,12,14),e.stroke()}e.beginPath(),e.moveTo(-4.4,-2),e.bezierCurveTo(-5,2,-8.4,6,-7.2,12),s==="wave"?(e.quadraticCurveTo(-1,18.2,6.8,13),e.quadraticCurveTo(9,7,5,1)):s==="point"?(e.quadraticCurveTo(-7.4,15,-5.2,16),e.lineTo(-5.1,28),e.quadraticCurveTo(-3.6,31,-1.2,28.2),e.lineTo(.5,16.2),e.quadraticCurveTo(7.5,19,7.9,12),e.quadraticCurveTo(10,8.4,5,1)):s==="thumbsup"?(e.quadraticCurveTo(-8,17,-2,17),e.lineTo(2.5,17),e.quadraticCurveTo(4,20,4,24),e.bezierCurveTo(4,29,9,27,9.2,22),e.quadraticCurveTo(11,9,5,1)):s==="present"?(e.bezierCurveTo(-6,18,-1,23,3,25),e.quadraticCurveTo(6,26,4.6,22.5),e.quadraticCurveTo(2.2,18.2,1.4,14.5),e.quadraticCurveTo(4.2,18.2,6.5,18.4),e.quadraticCurveTo(9,17.4,6.5,14),e.quadraticCurveTo(4.4,11.4,4.1,9),e.quadraticCurveTo(12,13,10.3,9.4),e.quadraticCurveTo(6.1,5.4,4.7,1)):(e.bezierCurveTo(-7.4,18,-5.3,22,-2,21),e.quadraticCurveTo(2,22,4.5,16),e.quadraticCurveTo(7,11,6.8,9),e.quadraticCurveTo(10.5,14.7,11,10.8),e.quadraticCurveTo(9.6,5.2,4.8,1)),e.lineTo(4.2,-2),e.closePath(),e.fill(),e.strokeStyle=c,e.lineWidth=1,e.beginPath(),e.moveTo(4.7,7),e.quadraticCurveTo(1.5,8,1.1,12),e.stroke(),e.restore()}function rn(e,t,a,n,r,s,l,i,c){let u=t.wardrobe||{},d=u.bottom||"trousers",o=/dress|gown|bodycon|satin|cocktail|sleeved/.test(t.outfitStyle),f=o||/skirt|tennis/.test(d),g=/shorts|briefs|^denim$/.test(d),H=o?c:Se(u.bottomColor,me(c,[36,28,48],.42)),b=u.legwear==="sheer"?me(i,Se(u.legwearColor,i),.53):i,y=u.shoes==="barefoot"?b:Se(u.shoeColor,[63,50,64]),I=Math.PI/180;f||(e.fillStyle=A(H),e.beginPath(),e.moveTo(-a.hipHalfW,n-7),e.quadraticCurveTo(-a.hipHalfW*.83,n+11,0,n+16),e.quadraticCurveTo(a.hipHalfW*.83,n+11,a.hipHalfW,n-7),e.fill());for(let w of l<0?[-1,1]:[1,-1]){let K=w>0?"left":"right",W=(s[K+"Hip"]||0)*I,_=W-(s[K+"Knee"]||0)*I,j={x:w*a.hipHalfW*.48,y:n-13},B={x:j.x+r*Math.sin(W)*l,y:j.y+r*Math.cos(W)},J={x:B.x+r*Math.sin(_)*l,y:B.y+r*Math.cos(_)},we=w*l>0,D=ee=>[1.1,.97,.73].map(ie=>A(C(ee,ie*(we?.84:1)))),$=a.hipHalfW,Z=f||g?b:H;if(It(e,j,B,$*.48,$*.32,...D(Z)),It(e,B,J,$*.32,$*.22,...D(Z)),g&&!f){let ee={x:j.x+(B.x-j.x)*.55,y:j.y+(B.y-j.y)*.55};It(e,j,ee,$*.49,$*.4,...D(H))}let Me={knee_boots:.84,heels:.43,ankle:.32,court_high_tops:.25}[u.shoes];if(Me){let ee={x:J.x+(B.x-J.x)*Me,y:J.y+(B.y-J.y)*Me};It(e,ee,J,$*(.23+.09*Me),$*.23,...D(y))}let V=_+(s[K+"AnkleFlex"]||0)*I,q={x:J.x+(l+w*.18)*$*.49,y:J.y+6-$*.38*Math.sin(V)};It(e,J,q,$*.23,$*.175,...D(y))}if(f){let w=a.hipHalfW,K=n+r*(d==="midi_skirt"||/gown/.test(t.outfitStyle)?1.36:.68),W=((s.leftHip||0)-(s.rightHip||0))*l*.14,_=e.createLinearGradient(-w,0,w,0);_.addColorStop(0,A(C(H,.78))),_.addColorStop(.48,A(H)),_.addColorStop(1,A(C(H,.69))),e.fillStyle=_,e.beginPath(),e.moveTo(-w,n-6),e.lineTo(w,n-6),e.lineTo(w*1.13+W,K),e.quadraticCurveTo(W,K+6,-w*1.13+W,K),e.closePath(),e.fill()}}function Fo(e,t,a,n,r,s=performance.now(),l={}){let i={...Ea,...n||{}};i.headwear==="headscarf"&&(i.hairStyle="none"),e.clearRect(0,0,t,a),e.save(),an(e,t,a,i,r);let{cx:c,cy:u,scale:d}=Bo(t,a,i),o=Ko(i),f=s*.001,g=Ho(r,s,l.reducedMotion),H=!!(r.guideTravel||r.tourPointing),b=H?Math.sin((g?.rootYaw||0)*Math.PI/180):0,y=96*P(i.legLength??1,.73,1.35),I=No(r,g),w=Se(i.skinColor,[241,198,176]),K=P(i.synthFinish??0,0,1),W=me(w,[218,228,242],K*.55),_=me(C(W,1.12,.25),[248,252,255],K*.45),j=me(C(W,.8,.35),[118,136,166],K*.55),B=me(C(W,.64,.45),[72,88,118],K*.55),J=Se(i.hairColor,[60,39,52]),we=Se(i.hairHighlight,C(J,1.45)),D=Se(i.outfitPrimary,[30,47,77]),$=Se(i.outfitSecondary,[244,246,251]),Z=Se(i.outfitAccent,[56,189,248]),Me=Math.sin(f*1.9)*1.15,V=r.x||{},q=p=>V[p]||0,ee=q("nod")*Math.sin(f*11)*3.8+q("bow")*7.5-q("bounce")*Math.abs(Math.sin(f*15))*2.4,ie=r.energy*2.5-r.pitchSt*.52+Math.sin(f*1.4)*.75+ee,F=Math.sin(f*.82)*.015+r.pitchSt*.006*Math.cos(f*1.8)+r.lookX*.032+q("tilt")*.095,re=P(i.restSmile??0,-.4,1),Ae=P(q("smile")+re*.75,-.4,1.2),at=P(q("browIn")-P(i.browMood??0,-1,1)*.55,-1.2,1.2),De=P(q("eyeWide")+P(i.eyeOpen??0,-.5,.5),-.8,1),te=r.lookX*5.2+q("shake")*Math.sin(f*13)*7+b*19,de=i.headwear||"none",bt=de==="beanie"||de==="cap"||de==="beret"||de==="fedora"||de==="chef",wt=-o.headH*.56-5,je=()=>{bt&&(e.beginPath(),e.rect(-400,wt,800,1200),e.clip())},Ke=r.lookY*3,be=r.jaw*14.2*(1-r.lipC*.55)*o.headScale,ot=o.chinBaseY+be,st=o.shoulderHalfW+o.torsoLen*.74+30,Qe=r.guideDirection?Math.min(d,t/(2*st)):d,Ht=c,At=u;if(H){let p=r.guideTravel?.point??1,h=-o.headH*1.32-26,m=o.shoulderY+o.torsoLen*1.12+2*y+9,E=Math.min(t/290,a*.97/(m-h)),O=Math.min(t/(1.7*st),a/290),S=a*.98-m*E,R=a*.07-h*O;Qe=E+(O-E)*p,At=S+(R-S)*p,Ht-=Ro(r.guideDirection)*.15*st*O*p}if(e.translate(Ht,At),e.scale(Qe*(1-.22*Math.abs(b)),Qe),g&&!l.showSculptHandles&&(e.translate((g.rootX||0)*21+(g.rootSway||0)*44,(g.leftKnee||0)*.17),e.rotate((g.torsoLean||0)*Math.PI/420)),de==="headscarf"){let p=Se(i.headwearColor,[180,69,47]);e.save(),e.translate(-te*.42,ie*.65),e.rotate(F*.55);let h=e.createLinearGradient(0,-o.headH,0,o.shoulderY+30);h.addColorStop(0,A(C(p,.95))),h.addColorStop(1,A(C(p,.62))),e.fillStyle=h,e.beginPath(),e.moveTo(-o.headW-9,-14),e.bezierCurveTo(-o.headW-15,-o.headH*1.36-16,o.headW+15,-o.headH*1.36-16,o.headW+9,-14),e.bezierCurveTo(o.headW+16,30,o.shoulderHalfW*.74,o.shoulderY+2,o.shoulderHalfW*.82,o.shoulderY+22),e.lineTo(-o.shoulderHalfW*.82,o.shoulderY+22),e.bezierCurveTo(-o.shoulderHalfW*.74,o.shoulderY+2,-o.headW-16,30,-o.headW-9,-14),e.closePath(),e.fill(),e.restore()}let Ze=i.hairStyle==="curly_halo"||i.hairStyle==="afro";if(i.hairStyle==="ponytail"){e.save(),e.translate(-te*.42,ie*.65),e.rotate(F*.55),je();let p=Math.sin(f*1.6)*1.6+q("shake")*Math.sin(f*13-.6)*5,h=-o.headH*.58,m=o.shoulderY+34,E=e.createLinearGradient(0,h,0,m);E.addColorStop(0,A(C(J,.95))),E.addColorStop(1,A(C(J,.55))),e.fillStyle=E,e.beginPath(),e.moveTo(o.headW*.35,h),e.bezierCurveTo(o.headW+26,h-4,o.headW+30+p,18,o.headW+20+p,m-20),e.quadraticCurveTo(o.headW+14+p,m+4,o.headW+6+p,m),e.bezierCurveTo(o.headW+12+p*.6,26,o.headW+6,-6,o.headW*.2,h+14),e.closePath(),e.fill(),e.restore()}if(i.hairStyle==="pigtails"){e.save(),e.translate(-te*.42,ie*.65),e.rotate(F*.55),je();let p=Math.sin(f*1.6)*1.4+q("shake")*Math.sin(f*13-.6)*4,h=4,m=o.shoulderY+30;for(let E of[-1,1]){let O=E*(o.headW-3),S=e.createLinearGradient(0,h-10,0,m);S.addColorStop(0,A(C(J,1.02))),S.addColorStop(1,A(C(J,.58))),e.fillStyle=S,e.beginPath(),e.moveTo(O,h-12),e.bezierCurveTo(O+E*34,h-12,O+E*40+p,m-36,O+E*24+p,m-6),e.quadraticCurveTo(O+E*15+p,m+7,O+E*6+p,m-8),e.bezierCurveTo(O+E*12,m-40,O+E*5,h+24,O-E*3,h+10),e.closePath(),e.fill(),e.fillStyle=A(Z),e.beginPath(),e.ellipse(O+E*12.5,h+3,4.4,7,E*.45,0,Math.PI*2),e.fill()}e.restore()}if(i.hairStyle==="long_waves"||i.hairStyle==="shoulder_lob"||i.hairStyle==="sleek_bob"||i.hairStyle==="long_straight"||i.hairStyle==="braids"||Ze){e.save(),e.translate(-te*.42,ie*.65),e.rotate(F*.55),je();let p=i.hairStyle==="braids"?36:i.hairStyle==="long_straight"?o.shoulderY+66:i.hairStyle==="long_waves"?o.shoulderY+46:i.hairStyle==="shoulder_lob"?o.shoulderY+18:Ze?42:48,h=i.hairStyle==="afro"?38:i.hairStyle==="curly_halo"?24:i.hairStyle==="long_waves"?17:i.hairStyle==="long_straight"?7:11,m=e.createLinearGradient(0,-o.headH-16,0,p);if(m.addColorStop(0,A(C(J,1.05))),m.addColorStop(.6,A(C(J,.75))),m.addColorStop(1,A(C(J,.48))),e.fillStyle=m,e.beginPath(),Ze){let E=i.hairStyle==="afro",O=o.headW+h,S=o.headH*.92+(E?30:16),R=E?-22:-14,G=E?24:18;e.moveTo(O,R);for(let ce=0;ce<G;ce++){let Ie=(ce+1)*2*Math.PI/G,Ce=(ce+.5)*2*Math.PI/G,qe=5+2*Math.sin(ce*2.4);e.quadraticCurveTo((O+qe)*Math.cos(Ce),R+(S+qe)*Math.sin(Ce),O*Math.cos(Ie),R+S*Math.sin(Ie))}e.closePath()}else e.moveTo(-o.headW-9,-12),e.bezierCurveTo(-o.headW-15,-o.headH-20,o.headW+15,-o.headH-20,o.headW+9,-12),i.hairStyle==="long_waves"?(e.bezierCurveTo(o.headW+24,24,o.headW+1,39,o.headW+12,65),e.bezierCurveTo(o.headW+26,94,o.headW+4,p-9,o.headW+10,p),e.quadraticCurveTo(o.headW-6,p-2,o.headW-6,p-21)):e.bezierCurveTo(o.headW+h+4,34,o.headW+h,p-9,o.headW-1,p),e.quadraticCurveTo(1,p+10,-o.headW+1,p-2),e.bezierCurveTo(-o.headW-h,p-16,-o.headW-h-4,34,-o.headW-9,-12),e.closePath();if(e.fill(),!Ze){e.clip(),e.fillStyle=A(me(J,we,.37),.66);for(let E of[-1,1])e.beginPath(),e.moveTo(E*(o.headW-9),-o.headH+6),e.bezierCurveTo(E*(o.headW+35),4,E*(o.headW-3),p*.5,E*(o.headW+9),p-3),e.bezierCurveTo(E*(o.headW-13),p*.56,E*(o.headW+25),2,E*(o.headW-9),-o.headH+6),e.fill()}e.restore()}let M=o.shoulderY+Me*.65,z=M+o.shoulderDrop-q("shrug")*10,U=M+o.torsoLen*.68,X=M+o.torsoLen*1.12;H&&rn(e,i,o,X,y,g||{},b,W,D);let x=e.createLinearGradient(-o.neckHalfW-8,42,o.neckHalfW+8,M+16);if(x.addColorStop(0,A(j)),x.addColorStop(.36,A(_)),x.addColorStop(.72,A(W)),x.addColorStop(1,A(B)),e.fillStyle=x,e.beginPath(),e.moveTo(-o.neckHalfW,34),e.quadraticCurveTo(-o.neckHalfW-1,M-6,-o.neckHalfW-24,M+18),e.lineTo(o.neckHalfW+24,M+18),e.quadraticCurveTo(o.neckHalfW+1,M-6,o.neckHalfW,34),e.closePath(),e.fill(),K>.35){e.strokeStyle=A(Z,.42*K),e.lineWidth=1.2;for(let p of[49,59])e.beginPath(),e.moveTo(-o.neckHalfW*.92,p),e.quadraticCurveTo(0,p+3.5,o.neckHalfW*.92,p),e.stroke()}let Q=e.createRadialGradient(te*.5,51+ie,4,te*.3,56+ie,o.neckHalfW*1.48);Q.addColorStop(0,"rgba(38, 18, 16, 0.44)"),Q.addColorStop(1,"rgba(38, 18, 16, 0)"),e.fillStyle=Q,e.beginPath(),e.ellipse(te*.35,55+ie,o.neckHalfW*1.28,15+be*.25,0,0,Math.PI*2),e.fill();let Y=i.outfitStyle||"blazer",he=["tee","polo","scoop","apron","rugby_shirt"].includes(Y),le=Y==="vest"?$:D,ve=[A(C(le,1.13)),A(le),A(C(le,.72))],He=[A(_),A(W),A(j)],ke=A(me(le,Z,.32)),Te=r.energy*5.5+Math.max(0,r.pitchSt)*.7,Ne=g&&r.bodyMotion&&!r.guideTravel&&s<r.bodyMotion.end,ue=Ne&&r.bodyMotion.id==="wave",Ue=H&&I?.side===1?-1:1,We=[];for(let p of[-1,1]){let h=o.armThick,m={x:p*(o.shoulderHalfW-h*.4),y:z+h*.68},E={x:p*(o.shoulderHalfW+h*.5),y:M+o.torsoLen*.59},O={x:p*(o.hipHalfW+h*.75),y:X-18},S="relaxed",R=0;if(i.posture==="presenter"&&p===1?(O.x=o.chestHalfW*.68,O.y=U-17-Te,R=.12,S="present"):i.posture==="confident"?(E.x=p*(o.waistHalfW+h*.42),E.y=M+o.torsoLen*.56,O.x=-p*o.chestHalfW*.27,O.y=M+o.torsoLen*.43+h*(p<0?-.6:.34)):i.posture==="welcoming"&&(O.x=p*(o.chestHalfW+h*1.52),O.y-=3+Te*.6),p===Ue&&!r.guideTravel&&(ue||r.emote==="thumbsup")){let G=ue?P((g.rightArmLift||0)/74,0,1):q("thumbUp"),ce=ue&&g.rightWristBend||0,Ie=P(t/(2*Qe)-Math.abs(m.x)-32,6,o.torsoLen*.21);E.x+=(m.x+p*Ie-E.x)*G,E.y+=(m.y+o.torsoLen*.19-E.y)*G,O.x+=(m.x+p*(Ie*.9+ce*.24)-O.x)*G,O.y+=(m.y-o.torsoLen*.26-O.y)*G,R=ce*Math.PI/180,S=ue?"wave":"thumbsup"}else if((Ne||r.guideTravel)&&!ue){S="relaxed";let G=p===1?"right":"left",ce=Math.PI/180,Ie=(g[G+"ArmLift"]||0)*ce,Ce=(g[G+"Shoulder"]||0)*ce,qe=(g[G+"Elbow"]||0)*ce,et=o.torsoLen*.43;if(E.x=m.x+p*et*Math.sin(Ie+.13),E.y=m.y+et*Math.cos(Ie)*Math.cos(Ce),O.x=E.x+p*et*.87*Math.sin(Ie+qe*.36),O.y=E.y+et*.87*Math.cos(Ie+qe*.36)*Math.cos(Ce+qe),r.guideTravel){let Zt=b*et*Math.sin(Ce);E.x+=Zt,O.x+=Zt+b*et*.87*Math.sin(Ce+qe)}R=(g[G+"WristBend"]||0)*ce}if(I?.side===p){let G=o.torsoLen*.72,ce=I.elevation,Ie=m.x+p*G*.48*Math.cos(ce-.25),Ce=m.y-G*.48*Math.sin(ce-.25);E.x+=(Ie-E.x)*I.weight,E.y+=(Ce-E.y)*I.weight,O.x+=(Ie+p*G*.52*Math.cos(ce+.2)-O.x)*I.weight,O.y+=(Ce-G*.52*Math.sin(ce+.2)-O.y)*I.weight,R=0,S=H?"point":"present"}if(he){let G={x:m.x*.56+E.x*.44,y:m.y*.56+E.y*.44};It(e,G,E,h*.66,h*.56,...He),It(e,m,G,h*.9,h*.8,...ve,Y==="rugby_shirt"?A(Z):ke)}else It(e,m,E,h*.88,h*.71,...ve),Y==="track_jacket"&&(e.strokeStyle=A(Z),e.lineWidth=h*.19,e.beginPath(),e.moveTo(m.x+p*h*.46,m.y),e.lineTo(E.x+p*h*.39,E.y),e.stroke());We.push({elbow:E,wrist:O,dir:p,wristBend:R,gesture:S})}let se=e.createLinearGradient(-o.shoulderHalfW,M,o.shoulderHalfW,X);se.addColorStop(0,A(C(D,1.16))),se.addColorStop(.48,A(D)),se.addColorStop(1,A(C(D,.66)));let ye=["blazer","suit_tie","vest","cardigan","jacket"].includes(Y),Ge=o.shoulderHalfW*(Y==="vest"?.83:.98),k=p=>M+(U-M)*p/1.57,it=k(ye?2.1:Y==="field_overshirt"?1.96:1.57);if(e.fillStyle=se,e.beginPath(),e.moveTo(-o.neckHalfW-4,M-3),e.quadraticCurveTo(-Ge*.79,M-2,-Ge,z),e.quadraticCurveTo(-Ge,z+15,-o.chestHalfW,M+o.torsoLen*.32),e.bezierCurveTo(-o.chestHalfW+2,M+o.torsoLen*.5,-o.waistHalfW,U-12,-o.waistHalfW,U),e.quadraticCurveTo(-o.waistHalfW,(U+X)*.5,-o.hipHalfW,X),e.lineTo(o.hipHalfW,X),e.quadraticCurveTo(o.waistHalfW,(U+X)*.5,o.waistHalfW,U),e.bezierCurveTo(o.waistHalfW,U-12,o.chestHalfW-2,M+o.torsoLen*.5,o.chestHalfW,M+o.torsoLen*.32),e.quadraticCurveTo(Ge,z+15,Ge,z),e.quadraticCurveTo(Ge*.79,M-2,o.neckHalfW+4,M-3),e.quadraticCurveTo(0,M+14,-o.neckHalfW-4,M-3),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 255, 255, 0.14)",e.lineWidth=1.3,e.stroke(),Y!=="apron"&&Da.some(({id:p})=>p===Y)){let p=Se(i.wardrobe?.bottomColor,me(D,[36,28,48],.42)),h=Se(i.wardrobe?.bottomAccent,Z),m=Math.max(o.hipHalfW,o.waistHalfW)+2;e.save(),e.clip(),e.fillStyle=A(p),e.fillRect(-m,it,m*2,X-it),!ye&&Y!=="field_overshirt"&&(e.fillStyle=A(me(p,h,.22)),e.fillRect(-m,U,m*2,k(1.7)-U)),e.restore()}function Wt(p,h,m,E){let O=M+2,S=2*k(h)-O;e.fillStyle=x,e.beginPath(),e.moveTo(-p,O),e.quadraticCurveTo(-o.neckHalfW-6,M-1,-o.neckHalfW,M-5),e.lineTo(o.neckHalfW,M-5),e.quadraticCurveTo(o.neckHalfW+6,M-1,p,O),e.quadraticCurveTo(0,S,-p,O),e.closePath(),e.fill(),e.strokeStyle=m,e.lineWidth=E,e.beginPath(),e.moveTo(-p,O),e.quadraticCurveTo(0,S,p,O),e.stroke()}if(["rugby_shirt","track_jacket","field_overshirt"].includes(Y)){e.save(),e.clip();let p=o.shoulderHalfW+8,h=A(Z),m=A(me(D,$,.32));if(Y==="rugby_shirt"){e.fillStyle=h;for(let E of[.43,1.04]){let O=k(E);e.fillRect(-p,O,2*p,k(E+.26)-O),e.fillRect(-p,k(E+.3),2*p,1.6)}}else if(Y==="track_jacket"){e.strokeStyle=h,e.lineWidth=k(.135)-M,e.beginPath();let E=o.shoulderHalfW*.85;e.moveTo(-E,k(.38)),e.quadraticCurveTo(0,k(1.16),E,k(.38)),e.stroke(),e.fillStyle=A(C(D,.6)),e.fillRect(-1.8,M,3.6,U-M),e.fillStyle=A(me(Z,[179,183,189],.42)),e.fillRect(-.8,M,1.6,U-M),e.fillStyle=h,e.fillRect(-1.9,k(.31),3.8,6),e.fillStyle=A(me(D,[51,45,67],.35)),e.fillRect(-p,k(1.47),2*p,U-k(1.47))}else{let E=o.chestHalfW*.52,O=k(.62);e.fillStyle=m,e.fillRect(-2.8,M,5.6,it-M);for(let S of[-1,1]){let R=S*o.chestHalfW*.54-E*.5;e.fillStyle=A(me(D,Z,.2)),e.beginPath(),e.roundRect(R,O,E,o.torsoLen*.17,[0,0,4,4]),e.fill(),e.fillStyle=A(C(D,.65)),e.fillRect(R-.7,O,E+1.4,4.5)}e.fillStyle=A(me(D,[48,40,61],.5));for(let S=0;S<5;S++)e.beginPath(),e.arc(0,M+o.torsoLen*(.16+S*.135),1.9,0,Math.PI*2),e.fill()}if(Y!=="track_jacket"){e.fillStyle=Y==="rugby_shirt"?A($):m;for(let E of[-1,1])e.beginPath(),e.moveTo(E*1.8,M+5),e.lineTo(E*(o.neckHalfW+5),M-3),e.lineTo(E*(o.neckHalfW+15),k(.15)),e.lineTo(E*o.neckHalfW*.98,k(.31)),e.closePath(),e.fill()}if(e.restore(),Y==="rugby_shirt"){e.fillStyle=A(me(D,Z,.65)),e.fillRect(-2.8,k(.09),5.6,k(.5)-k(.09)),e.fillStyle=h;for(let E of[.24,.37])e.beginPath(),e.arc(0,k(E),1.2,0,Math.PI*2),e.fill()}else Y==="track_jacket"&&(e.strokeStyle=h,e.lineWidth=2,e.beginPath(),e.moveTo(-o.neckHalfW-2,M-3),e.quadraticCurveTo(0,M+7,o.neckHalfW+2,M-3),e.stroke())}else if(ye){let p=k(Y==="suit_tie"?1.31:1.08),h=o.chestHalfW*.5,m=A(me(D,Z,Y==="jacket"?.58:.17));if(e.beginPath(),e.moveTo(-o.neckHalfW,M-4),e.quadraticCurveTo(-h*.99,M+3,-h,M+10),e.lineTo(0,p),e.lineTo(h,M+10),e.quadraticCurveTo(h*.99,M+3,o.neckHalfW,M-4),e.quadraticCurveTo(0,M+4,-o.neckHalfW,M-4),e.closePath(),e.fillStyle=A($),e.fill(),e.strokeStyle=m,e.lineWidth=Y==="cardigan"?3:1.5,e.lineJoin="round",e.stroke(),e.beginPath(),e.moveTo(0,p),e.lineTo(0,it),e.stroke(),Y==="blazer"||Y==="suit_tie"){e.fillStyle=A(me(D,[214,212,231],.16));for(let E of[-1,1])e.beginPath(),e.moveTo(E*o.neckHalfW,M-4),e.lineTo(E*(h+13),k(.2)),e.lineTo(E*(h+4),k(.31)),e.lineTo(E*(h+11),k(.37)),e.lineTo(0,p),e.lineTo(E*h,M+10),e.closePath(),e.fill()}if(Y==="suit_tie"&&i.neckwear!=="bowtie")e.fillStyle=A(Z),e.beginPath(),e.moveTo(-5.8,k(.12)),e.lineTo(5.8,k(.12)),e.lineTo(3.5,k(.26)),e.lineTo(6.2,k(1.11)),e.lineTo(0,k(1.23)),e.lineTo(-6.2,k(1.11)),e.lineTo(-3.5,k(.26)),e.closePath(),e.fill();else if(Y==="cardigan"){e.fillStyle=A(Z);for(let E of[1.12,1.45,1.78])e.beginPath(),e.arc(.8,k(E),2.3,0,Math.PI*2),e.fill()}else if(Y==="jacket"){e.strokeStyle=A(Z),e.lineWidth=1.3;for(let E=k(.42);E<it;E+=4){let O=h*Math.max(0,(p-E)/(p-M-10));for(let S of[-1,1])e.beginPath(),e.moveTo(S*O,E),e.lineTo(S*(O+2.2),E+.8),e.stroke()}}}else if(Y==="turtleneck"||Y==="hoodie"){let p=Y==="hoodie",h=o.neckHalfW*(p?1.45:1.03),m=k(p?-.15:-.24);if(e.fillStyle=se,e.beginPath(),e.moveTo(-h,m),e.quadraticCurveTo(0,m+3.5,h,m),e.lineTo(h+(p?7:1),k(.11)),e.quadraticCurveTo(0,k(p?.23:.16),-h-(p?7:1),k(.11)),e.closePath(),e.fill(),e.strokeStyle=A(C(D,1.22)),e.lineWidth=1.5,e.beginPath(),e.moveTo(-h,m),e.quadraticCurveTo(0,m+3.5,h,m),e.stroke(),p){for(let E of[-1,1]){let O=o.chestHalfW*.3*E;e.strokeStyle=A($),e.lineWidth=2,e.beginPath(),e.moveTo(O*1.16,k(.15)),e.quadraticCurveTo(O*.82,k(.53),O,k(.82)),e.stroke(),e.strokeStyle=A(Z),e.lineWidth=2.6,e.beginPath(),e.moveTo(O*.94,k(.71)),e.lineTo(O,k(.82)),e.stroke()}e.fillStyle=A(me(D,[48,40,61],.27)),e.beginPath(),e.moveTo(-o.waistHalfW*.43,k(1.16)),e.lineTo(o.waistHalfW*.43,k(1.16)),e.lineTo(o.waistHalfW*.7,k(1.38)),e.lineTo(o.waistHalfW*.7,U),e.lineTo(-o.waistHalfW*.7,U),e.lineTo(-o.waistHalfW*.7,k(1.38)),e.closePath(),e.fill()}}else if(Y==="sweater")Wt(o.neckHalfW+2,.1,A(C(D,1.16)),3.2);else if(Y==="polo"||Y==="shirt"){let p=Y==="shirt";e.fillStyle=A(me(D,[48,40,61],.27)),e.fillRect(-1.9,k(.19),3.8,k(p?1.57:.81)-k(.19)),e.fillStyle=A($);for(let m of p?[.46,.71,.96,1.21,1.46]:[.46,.69])e.beginPath(),e.arc(0,k(m),1.55,0,Math.PI*2),e.fill();p&&(e.fillStyle=A(me(D,$,.2)),e.beginPath(),e.moveTo(-o.chestHalfW*.7,k(.61)),e.lineTo(-o.chestHalfW*.33,k(.61)),e.lineTo(-o.chestHalfW*.34,k(.84)),e.lineTo(-o.chestHalfW*.5,k(.91)),e.lineTo(-o.chestHalfW*.68,k(.84)),e.closePath(),e.fill());let h=me(D,Z,.15);e.fillStyle=A(h),e.strokeStyle=A(me(h,Z,.65)),e.lineWidth=1;for(let m of[-1,1])e.beginPath(),e.moveTo(0,k(.17)),e.lineTo(m*o.neckHalfW*.87,M-3),e.quadraticCurveTo(m*o.neckHalfW*1.68,M-1,m*o.chestHalfW*.64,k(.17)),e.lineTo(m*o.chestHalfW*.42,k(.34)),e.closePath(),e.fill(),e.beginPath(),e.moveTo(m*o.chestHalfW*.64,k(.17)),e.lineTo(m*o.chestHalfW*.42,k(.34)),e.stroke()}else if(Y==="scoop"){let p=Math.min(o.shoulderHalfW*.79,o.chestHalfW*.81);Wt(p,.56,A(C(D,1.22)),2),e.strokeStyle=A(B,.22),e.lineWidth=1.1;for(let h of[-1,1])e.beginPath(),e.moveTo(h*6,M+12),e.quadraticCurveTo(h*16,M+8.5,h*(p-5),M+6),e.stroke()}else if(Y==="apron"){Wt(o.neckHalfW+8,.26,A(C(D,.84)),2);let p=k(.48),h=o.chestHalfW*.5;e.strokeStyle=A($),e.lineWidth=4.8,e.lineCap="round";for(let O of[-1,1])e.beginPath(),e.moveTo(O*(o.neckHalfW+2),M-1),e.lineTo(O*(h-3),p+2),e.stroke();let m=e.createLinearGradient(0,p,0,X);m.addColorStop(0,A($)),m.addColorStop(1,A(C($,.8))),e.fillStyle=m,e.beginPath(),e.moveTo(-h,p),e.lineTo(h,p),e.quadraticCurveTo(h+4,U-10,o.waistHalfW+1,U+2),e.lineTo(o.hipHalfW,X),e.lineTo(-o.hipHalfW,X),e.lineTo(-o.waistHalfW-1,U+2),e.quadraticCurveTo(-h-4,U-10,-h,p),e.closePath(),e.fill();let E=o.chestHalfW*.3;e.fillStyle=A(me($,D,.22)),e.beginPath(),e.moveTo(-E,k(.77)),e.lineTo(E,k(.77)),e.lineTo(E*.96,k(1.02)),e.lineTo(E*.7,k(1.11)),e.lineTo(-E*.7,k(1.11)),e.lineTo(-E*.96,k(1.02)),e.closePath(),e.fill(),e.fillStyle=A(Z),e.beginPath(),e.rect(-E,k(.78),E*2,k(.82)-k(.78)),e.fill()}else Y==="tee"?(Wt(o.neckHalfW+8,.26,A(C(D,.78)),2.5),e.fillStyle=A(Z,.94),e.beginPath(),e.arc(0,k(.78),10.5,0,Math.PI*2),e.fill(),e.fillStyle=A($,.92),e.beginPath(),e.arc(0,k(.78),4.6,0,Math.PI*2),e.fill()):Y==="cyber"&&(e.strokeStyle=A(Z),e.lineWidth=2.4,e.beginPath(),e.moveTo(-o.chestHalfW*.7,k(.32)),e.lineTo(-o.chestHalfW*.2,k(.6)),e.lineTo(o.chestHalfW*.2,k(.6)),e.lineTo(o.chestHalfW*.7,k(.32)),e.stroke(),e.fillStyle=A(me(D,Z,.44)),e.beginPath(),e.arc(0,k(.6),5.6,0,Math.PI*2),e.fill(),e.fillStyle=A(Z,.85+r.voicing*.15),e.beginPath(),e.arc(0,k(.6),3.2,0,Math.PI*2),e.fill());i.nameBadge&&Y!=="cyber"&&Y!=="apron"&&(e.fillStyle=A(Z),e.beginPath(),e.roundRect(o.chestHalfW*.37,k(.52),o.chestHalfW*.31,k(.62)-k(.52),1.9),e.fill());let lt=i.brooch||"none";if(lt!=="none"&&Y!=="cyber"){let p=Se(i.broochColor,[230,195,92]),h=-o.chestHalfW*.4,m=M+29;if(e.fillStyle=A(p),e.strokeStyle=A(C(p,.62),.8),e.lineWidth=.8,e.beginPath(),lt==="star"){for(let E=0;E<10;E++){let O=E%2?2.9:6.6,S=E/10*Math.PI*2-Math.PI/2;e[E?"lineTo":"moveTo"](h+Math.cos(S)*O,m+Math.sin(S)*O)}e.closePath()}else if(lt==="heart")e.moveTo(h,m+5.8),e.bezierCurveTo(h-9.5,m-.5,h-4.4,m-7.6,h,m-2.6),e.bezierCurveTo(h+4.4,m-7.6,h+9.5,m-.5,h,m+5.8);else if(lt==="flower")for(let E=0;E<5;E++){let O=E/5*Math.PI*2-Math.PI/2;e.moveTo(h+Math.cos(O)*3.9+3,m+Math.sin(O)*3.9),e.arc(h+Math.cos(O)*3.9,m+Math.sin(O)*3.9,3,0,Math.PI*2)}else e.arc(h,m,4.8,0,Math.PI*2);e.fill(),e.stroke(),e.fillStyle=lt==="flower"?A(C(p,.6)):"rgba(255, 255, 255, 0.55)",e.beginPath(),e.arc(lt==="flower"?h:h-1.4,lt==="flower"?m:m-1.6,lt==="flower"?2.2:1.2,0,Math.PI*2),e.fill()}let Lt=i.neckwear||"none";if(Lt!=="none"){let p=Se(i.neckwearColor,[217,164,65]);if(Lt==="necklace")e.strokeStyle=A(p),e.lineWidth=1.2,e.beginPath(),e.moveTo(-o.neckHalfW+1.5,M-6),e.quadraticCurveTo(0,M+19,o.neckHalfW-1.5,M-6),e.stroke(),e.fillStyle=A(p),e.beginPath(),e.moveTo(0,M+9),e.quadraticCurveTo(4.4,M+14.5,0,M+18.5),e.quadraticCurveTo(-4.4,M+14.5,0,M+9),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.6)",e.beginPath(),e.arc(-1,M+12.6,1,0,Math.PI*2),e.fill();else if(Lt==="bowtie"){e.fillStyle=A(p);for(let h of[-1,1])e.beginPath(),e.moveTo(h*2,M+5.5),e.quadraticCurveTo(h*9,M-3.5,h*15,M-.5),e.lineTo(h*15,M+12),e.quadraticCurveTo(h*9,M+14.5,h*2,M+6.5),e.closePath(),e.fill();e.fillStyle=A(C(p,.74)),e.beginPath(),e.roundRect(-3.2,M+1.2,6.4,9.6,2.4),e.fill()}else if(Lt==="scarf"){let h=e.createLinearGradient(0,M-22,0,M+12);h.addColorStop(0,A(C(p,1.16))),h.addColorStop(1,A(C(p,.78))),e.fillStyle=h,e.beginPath(),e.moveTo(-o.neckHalfW-9,M-13),e.quadraticCurveTo(0,M-23,o.neckHalfW+9,M-13),e.quadraticCurveTo(o.neckHalfW+14,M+1,o.neckHalfW+6,M+9),e.quadraticCurveTo(0,M+19,-o.neckHalfW-6,M+9),e.quadraticCurveTo(-o.neckHalfW-14,M+1,-o.neckHalfW-9,M-13),e.closePath(),e.fill(),e.fillStyle=A(C(p,.88)),e.beginPath(),e.moveTo(4,M+8),e.lineTo(17,M+6),e.lineTo(21,M+52),e.lineTo(8,M+54),e.closePath(),e.fill(),e.strokeStyle=A(C(p,.62),.7),e.lineWidth=1;for(let m of[M-6,M+2])e.beginPath(),e.moveTo(-o.neckHalfW-7,m),e.quadraticCurveTo(0,m+8,o.neckHalfW+7,m),e.stroke()}else if(Lt==="lanyard"){let h=M+56;e.strokeStyle=A(p),e.lineWidth=2.4,e.lineCap="round";for(let m of[-1,1])e.beginPath(),e.moveTo(m*(o.neckHalfW+1),M-2),e.lineTo(0,h),e.stroke();e.fillStyle="#f8fafc",e.strokeStyle="rgba(15, 23, 42, 0.28)",e.lineWidth=.9,e.beginPath(),e.roundRect(-10,h-2,20,26,2.6),e.fill(),e.stroke(),e.fillStyle=A(p),e.fillRect(-10,h-2,20,6),e.fillStyle=A(W),e.beginPath(),e.arc(0,h+10,3.4,0,Math.PI*2),e.fill(),e.fillStyle="rgba(15, 23, 42, 0.5)",e.fillRect(-6,h+16.5,12,1.6),e.fillRect(-4,h+19.6,8,1.4)}}if(i.hairStyle==="braids"){e.save(),je();for(let p of[-1,1]){let h=p*(o.headW-1.5)-te*.3,m=8,E=M+54,O=Math.max(8,Math.round((E-m)/8.5));for(let R=0;R<O;R++){let G=R/(O-1),ce=m+(E-m)*G,Ie=h+p*Math.sin(G*2.2)*5+Math.sin(f*1.5+G*3)*.6,Ce=8.4-G*2.6,qe=(R%2?1:-1)*.62;e.fillStyle=A(C(J,R%2?.8:1.08)),e.beginPath(),e.ellipse(Ie+(R%2?1.4:-1.4),ce,Ce*.82,Ce*1.12,qe,0,Math.PI*2),e.fill(),e.strokeStyle=A(C(J,.56),.55),e.lineWidth=.8,e.stroke()}let S=h+p*Math.sin(2.2)*5;e.fillStyle=A(Z),e.beginPath(),e.roundRect(S-4,E+1,8,4,2),e.fill(),e.fillStyle=A(C(J,.9)),e.beginPath(),e.moveTo(S-3.4,E+5),e.quadraticCurveTo(S,E+17,S+3.4,E+5),e.fill()}e.restore()}for(let{elbow:p,wrist:h,dir:m,wristBend:E,gesture:O}of We){let S=o.armThick,R=Math.atan2(p.x-h.x,h.y-p.y)+E,G=P(S/15,.78,1.28);It(e,p,h,S*(he?.57:.71),S*(he?.32:.45),...he?He:ve,he?null:ke),Y==="track_jacket"&&(e.strokeStyle=A(Z),e.lineWidth=S*.17,e.beginPath(),e.moveTo(p.x+m*S*.39,p.y),e.lineTo(h.x+m*S*.25,h.y-1),e.stroke()),on(e,h,R,G,-m,O,...He)}if(e.save(),e.translate(te*.35,ie+Ke*.4),e.rotate(F),["side_sweep","quiff","pixie","buzz","updo_bun","ponytail","pigtails","space_buns","mohawk"].includes(i.hairStyle)){let p=e.createLinearGradient(0,-o.headH-28,0,18);if(p.addColorStop(0,A(C(J,1.15))),p.addColorStop(1,A(C(J,.62))),e.fillStyle=p,e.save(),je(),i.hairStyle==="updo_bun"&&(e.beginPath(),e.arc(-te*.35,-o.headH-12,20*o.headScale,0,Math.PI*2),e.fill()),i.hairStyle==="space_buns")for(let m of[-1,1])e.beginPath(),e.arc(m*o.headW*.7-te*.35,-o.headH-8,15*o.headScale,0,Math.PI*2),e.fill();let h=i.hairStyle==="buzz"||i.hairStyle==="mohawk"?2.2:5.5;e.beginPath(),e.moveTo(-o.headW-h,-10),e.bezierCurveTo(-o.headW-h-4,-o.headH-14,o.headW+h+4,-o.headH-14,o.headW+h,-10),e.lineTo(o.headW-2,16),e.lineTo(-o.headW+2,16),e.closePath(),e.fill(),e.restore()}let ae=P(i.earSize??1,.65,1.45)*o.headScale;for(let p of[-1,1]){let h=p*(o.headW-.5)-te*.42,m=-2;if(i.earStyle==="cyber"){e.fillStyle=A(D),e.strokeStyle=A(Z,.85),e.lineWidth=1.6,e.beginPath(),e.roundRect(h-5*ae,m-14*ae,10*ae,28*ae,4*ae),e.fill(),e.stroke();continue}let E=e.createLinearGradient(h,m-16*ae,h,m+15*ae);E.addColorStop(0,A(_)),E.addColorStop(1,A(j)),e.fillStyle=E,e.beginPath(),i.earStyle==="pointed"?(e.moveTo(h-p*4*ae,m-11*ae),e.quadraticCurveTo(h+p*15*ae,m-22*ae,h+p*13*ae,m-4*ae),e.quadraticCurveTo(h+p*8*ae,m+14*ae,h-p*3*ae,m+14*ae),e.closePath()):e.ellipse(h,m,8.5*ae,15.8*ae,p*-.09,0,Math.PI*2),e.fill(),e.fillStyle=A(B,.34),e.beginPath(),e.ellipse(h-p*1.2*ae,m+1,4*ae,8.8*ae,p*-.08,0,Math.PI*2),e.fill()}let Mt=e.createRadialGradient(-14+te*.3,-26*o.headScale,8,0,6,o.headH*1.48);Mt.addColorStop(0,A(_)),Mt.addColorStop(.54,A(W)),Mt.addColorStop(.88,A(j)),Mt.addColorStop(1,A(B));let Gt=(6+P(i.chinRoundness??.65,0,1)*15)*o.headScale;e.fillStyle=Mt,e.beginPath(),e.moveTo(-o.headW,-20*o.headScale),e.bezierCurveTo(-o.headW,-o.headH-4,o.headW,-o.headH-4,o.headW,-20*o.headScale),e.bezierCurveTo(o.cheekW+1.5,-2,o.cheekW,14*o.headScale,o.jawW+3,34*o.headScale+be*.45),e.bezierCurveTo(o.jawW-4,48*o.headScale+be*.78,Gt,ot-.8,0,ot+2.8),e.bezierCurveTo(-Gt,ot-.8,-o.jawW+4,48*o.headScale+be*.78,-o.jawW-3,34*o.headScale+be*.45),e.bezierCurveTo(-o.cheekW,14*o.headScale,-o.cheekW-1.5,-2,-o.headW,-20*o.headScale),e.closePath(),e.fill(),e.strokeStyle=A(B,.28),e.lineWidth=1.25,e.stroke();let pt=i.browColor?Se(i.browColor,C(J,.85)):C(J,.85),rt=i.facialHair||"none";if(rt==="stubble"||rt==="beard"||rt==="goatee"){if(e.save(),e.clip(),e.fillStyle=A(pt,rt==="stubble"?.22:.88),e.beginPath(),rt==="goatee")e.ellipse(te*.65,ot-9,16*o.headScale,14*o.headScale,0,0,Math.PI*2);else{let p=Math.max(o.cheekW,o.jawW)+5,h=10*o.headScale,m=28*o.headScale+be*.3,E=te*.65,O=25*o.headScale+be*.25;e.moveTo(-p,h),e.quadraticCurveTo(-o.jawW+6,m,E-18*o.headScale,O),e.quadraticCurveTo(E,O-3,E+18*o.headScale,O),e.quadraticCurveTo(o.jawW-6,m,p,h),e.lineTo(p,ot+5),e.lineTo(-p,ot+5)}e.fill(),e.restore()}let kt=i.earrings||"none";if(kt!=="none"&&i.earStyle!=="cyber"&&de!=="headscarf"){let p=Se(i.earringColor,[230,195,92]);for(let h of[-1,1]){let m=h*(o.headW+2.2*ae)-te*.42,E=11.5*ae;if(e.fillStyle=A(p),e.strokeStyle=A(p),kt==="studs")e.beginPath(),e.arc(m,E,2.5*ae,0,Math.PI*2),e.fill();else if(kt==="hoops")e.lineWidth=1.7*ae,e.beginPath(),e.arc(m+h*.8,E+6.5*ae,6*ae,0,Math.PI*2),e.stroke();else{let O=(r.lookX*1.8+q("shake")*Math.sin(f*13-.8)*3)*ae;e.lineWidth=1,e.beginPath(),e.moveTo(m,E),e.lineTo(m+O*.5,E+6*ae),e.stroke(),e.beginPath(),e.moveTo(m+O*.5,E+5*ae),e.quadraticCurveTo(m+O+3.6*ae,E+12*ae,m+O,E+14.5*ae),e.quadraticCurveTo(m+O-3.6*ae,E+12*ae,m+O*.5,E+5*ae),e.fill()}e.fillStyle="rgba(255, 255, 255, 0.55)",e.beginPath(),e.arc(m-.7*ae,E-.7*ae+(kt==="drops"?11*ae:0),.9*ae,0,Math.PI*2),e.fill()}}let Ut=e.createRadialGradient(-10+te*.5,-34*o.headScale,2,-6+te*.4,-32*o.headScale,29*o.headScale);Ut.addColorStop(0,`rgba(255, 248, 244, ${.26+K*.22})`),Ut.addColorStop(1,"rgba(255, 248, 244, 0)"),e.fillStyle=Ut,e.beginPath(),e.ellipse(-6+te*.4,-32*o.headScale,28*o.headScale,15*o.headScale,-.1,0,Math.PI*2),e.fill(),e.save(),e.translate(te*.65,Ke*.6);let dt=r.lipS*3.6+Ae*3.2-q("frown")*4.4,Bt=P(i.blushIntensity??.2,0,.65);if(Bt>.01)for(let p of[-1,1]){let h=p*29*o.headScale,m=9*o.headScale-dt*.5,E=e.createRadialGradient(h,m,2,h,m,18*o.headScale);E.addColorStop(0,`rgba(232, 104, 116, ${Bt})`),E.addColorStop(1,"rgba(232, 104, 116, 0)"),e.fillStyle=E,e.beginPath(),e.arc(h,m,18*o.headScale,0,Math.PI*2),e.fill()}let Yt=P(i.freckles??0,0,1);if(Yt>.02){e.fillStyle=A(C(W,.62,.5),.2+Yt*.42);let p=Math.round(Wo.length*(.35+Yt*.65));for(let h=0;h<p;h++){let[m,E,O]=Wo[h];e.beginPath(),e.arc(m*o.headScale,E*o.headScale-dt*.3,O*o.headScale,0,Math.PI*2),e.fill()}}let Nt=P(i.ageLines??0,0,1);if(Nt>.02){let p=o.headScale;e.strokeStyle=A(B,.16+Nt*.4),e.lineCap="round",e.lineWidth=.9+Nt*.5;for(let h of[-39,-45.5])e.beginPath(),e.moveTo(-17*p,h*p),e.quadraticCurveTo(0,(h-2.2)*p,17*p,h*p),e.stroke();for(let h of[-1,1]){for(let[m,E]of[[-3,5],[0,6],[3,5]])e.beginPath(),e.moveTo(h*35.5*p,(-12+m*.5)*p),e.lineTo(h*(35.5+E)*p,(-12+m*1.5)*p),e.stroke();e.beginPath(),e.moveTo(h*13*p,-4.5*p),e.quadraticCurveTo(h*22*p,-1.5*p,h*30*p,-5*p),e.stroke(),e.beginPath(),e.moveTo(h*12*p,12*p),e.quadraticCurveTo(h*23*p,21*p-dt*.4,h*25*p,33*p-dt*.6+be*.3),e.stroke()}}i.beautyMark&&(e.fillStyle=A(C(B,.5),.82),e.beginPath(),e.arc(-17.5*o.headScale,24.5*o.headScale-dt*.5+be*.2,1.25*o.headScale,0,Math.PI*2),e.fill());let Kt=s-r.blinkStartMs,ha=Kt>=0&&Kt<145?Math.sin(Kt/145*Math.PI):0,ge=P(i.eyeSize??1,.75,1.38)*o.headScale,T=21.5*P(i.eyeSpacing??1,.8,1.24)*o.headScale,v=P(i.eyeTilt??.04,-.3,.35),oe=P(r.pitchSt*.85+r.energy*2.4+q("browUp")*5.2,-2.5,8.5),pe=P(i.eyeshadow??0,0,1),ne=Se(i.eyeshadowColor,[122,92,143]),Re=Se(i.irisColor,[59,130,166]),Le=i.irisColor2?Se(i.irisColor2,Re):Re,Be=P(i.eyeliner??0,0,1);for(let p of[-1,1]){let h=p*T,m=-12.5*o.headScale,E=p===1?q("wink")*.94:0,O=Math.max(ha,E,q("shut")*.96),S=Math.max(.55,6.2*ge*(1+De*.34)*(1-O*.94)),R=11.4*ge,G=-v*5.5,ce=p===1?Le:Re,Ie=e.createRadialGradient(h,m-1,2,h,m-1,15*ge);if(Ie.addColorStop(0,A(B,.18)),Ie.addColorStop(1,A(B,0)),e.fillStyle=Ie,e.beginPath(),e.ellipse(h,m-1,15*ge,11*ge,0,0,Math.PI*2),e.fill(),pe>.02){let ka=e.createLinearGradient(h,m-S*1.5-7.5*ge,h,m-S*.6);ka.addColorStop(0,A(ne,0)),ka.addColorStop(1,A(ne,.3+pe*.5)),e.fillStyle=ka,e.beginPath(),e.moveTo(h-p*(R+.5),m+.4),e.quadraticCurveTo(h-p*2,m-S*1.5-8.5*ge,h+p*(R+3.2),m-1.2+G),e.quadraticCurveTo(h,m-S*1.46,h-p*(R+.5),m+.4),e.closePath(),e.fill()}e.strokeStyle=A(B,.36),e.lineWidth=1.05,e.beginPath(),e.moveTo(h-p*R*.92,m-2.8-S*.52),e.quadraticCurveTo(h,m-5.8-S*.85,h+p*R*.95,m-2.6-S*.52+G*.6),e.stroke(),e.save(),e.beginPath(),e.moveTo(h-p*R,m+.6),e.quadraticCurveTo(h,m-S*1.46,h+p*R,m+.4+G),e.quadraticCurveTo(h,m+S*1.16,h-p*R,m+.6),e.closePath();let Ce=e.createLinearGradient(h,m-S,h,m+S);Ce.addColorStop(0,"#d6dce8"),Ce.addColorStop(.35,"#f9fafe"),Ce.addColorStop(1,"#ebeff7"),e.fillStyle=Ce,e.fill(),e.clip();let qe=h+r.lookX*3.2*ge,et=m+r.lookY*2.1*ge,Zt=5.6*ge,pa=e.createRadialGradient(qe-1.2*ge,et-1.4*ge,.7*ge,qe,et,Zt);pa.addColorStop(0,A(C(ce,1.38))),pa.addColorStop(.68,A(ce)),pa.addColorStop(1,A(C(ce,.36))),e.fillStyle=pa,e.beginPath(),e.arc(qe,et,Zt,0,Math.PI*2),e.fill(),e.fillStyle="#090c14",e.beginPath(),e.arc(qe,et,2.45*ge,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.95)",e.beginPath(),e.arc(qe-1.8*ge,et-1.9*ge,1.45*ge,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.56)",e.beginPath(),e.arc(qe+1.9*ge,et+1.5*ge,.78*ge,0,Math.PI*2),e.fill(),e.restore();let da=i.lashStyle||"classic";e.strokeStyle="#17141f",e.lineWidth=(da==="lush"?2.45:da==="classic"?1.95:1.55)*Math.sqrt(ge),e.lineCap="round",e.beginPath(),e.moveTo(h-p*(R+.3),m+.6),e.quadraticCurveTo(h,m-S*1.48,h+p*(R+(da==="lush"?1.9:.4)),m+.3+G-(da==="lush"?1:0)),e.stroke(),Be>.02&&(e.strokeStyle=`rgba(23, 20, 31, ${.6+Be*.4})`,e.lineWidth=(1.2+Be*1.5)*Math.sqrt(ge),e.beginPath(),e.moveTo(h+p*(R-3),m-.6+G*.8),e.quadraticCurveTo(h+p*(R+1.5),m-.2+G,h+p*(R+2.6+Be*3.6),m-1.4-Be*3+G),e.stroke());let _r=P(i.browThickness??1,.5,1.65),go=P(i.browArch??.2,-.2,.6)*10,xt=m-(12.8+oe)*o.headScale,Oo=3*_r*o.headScale,Ao=-at*3.6*o.headScale,Vr=at*1.5*o.headScale;e.fillStyle=A(pt),e.beginPath(),e.moveTo(h-p*(R+.5),xt+1.8+Ao),e.quadraticCurveTo(h+p*2,xt-3-go,h+p*(R+2.4),xt+1.5+Vr),e.quadraticCurveTo(h+p*2,xt-3-go+Oo,h-p*R,xt+1.8+Oo*.82+Ao),e.closePath(),e.fill()}let Tt=P(i.noseLength??1,.76,1.28)*o.headScale,fe=P(i.noseWidth??1,.72,1.35)*o.headScale,Ye=10.2*Tt,vt=e.createLinearGradient(-7*fe,-13,6*fe,Ye+3);vt.addColorStop(0,A(B,.05)),vt.addColorStop(1,A(B,.26)),e.fillStyle=vt,e.beginPath(),e.moveTo(1,-13*o.headScale),e.quadraticCurveTo(6.5*fe,1,9.2*fe,Ye-.6),e.quadraticCurveTo(3*fe,Ye+4.2,0,Ye+3.2),e.closePath(),e.fill(),e.fillStyle=A(B,.3),e.beginPath(),e.moveTo(-9.2*fe,Ye),e.quadraticCurveTo(0,Ye+5.8,9.2*fe,Ye),e.quadraticCurveTo(0,Ye+3,-9.2*fe,Ye),e.closePath(),e.fill(),e.fillStyle="rgba(56, 24, 20, 0.62)";for(let p of[-1,1])e.beginPath(),e.ellipse(p*4.5*fe,Ye+1.1,2.2*fe,1.1,p*-.28,0,Math.PI*2),e.fill();if(i.noseStud){let p=Se(i.earringColor,[230,195,92]);e.fillStyle=A(p),e.beginPath(),e.arc(7.4*fe,Ye-2.2,1.35,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.75)",e.beginPath(),e.arc(7*fe,Ye-2.6,.5,0,Math.PI*2),e.fill()}e.strokeStyle=A(B,.38),e.lineWidth=1.2,e.beginPath(),e.arc(-6.3*fe,Ye-.5,3.2*fe,Math.PI*.55,Math.PI*1.45),e.stroke(),e.beginPath(),e.arc(6.3*fe,Ye-.5,3.2*fe,-Math.PI*.45,Math.PI*.45),e.stroke(),e.strokeStyle="rgba(255, 246, 240, 0.38)",e.lineWidth=2.1,e.lineCap="round",e.beginPath(),e.moveTo(-.8,-10*o.headScale),e.lineTo(-.9,Ye-4.4),e.stroke(),e.fillStyle="rgba(255, 246, 240, 0.35)",e.beginPath(),e.ellipse(-.5,Ye-1.4,3.1*fe,2.3,0,0,Math.PI*2),e.fill(),e.fillStyle=A(B,.14),e.beginPath(),e.ellipse(0,(Ye+29*o.headScale)*.5,2.6,4.6*o.headScale,0,0,Math.PI*2),e.fill();let jt=30.8*o.headScale+be*.3,xe=P(i.mouthWidth??1,.76,1.3)*o.headScale,Xt=P(i.lipFullness??1,.65,1.52)*o.headScale,yt=r.phone==="F"||r.phone==="V",ft=r.lipR,La=r.lipS,Fr=P(r.lipC,0,yt?.68:1),Oe=(20.2+La*8.6-ft*7+Ae*1.8-q("frown")*1.2)*xe,Ma=17*(Math.max(0,r.jaw-.045)+.09*ft)*(1-Fr)**1.25,Rt=(yt?Math.max(2.6,Ma):Ma<.85?0:Ma)*o.headScale,ze=jt-(1.1+dt)*o.headScale*(1-.8*ft),Xe=jt-Rt*.37,ct=jt+Rt*.63,Jt=((yt?4.1:5.6)+ft*2.4-La*.8)*Xt,Ft=(4.4+ft*2.1-La*.7)*Xt;e.fillStyle=A(B,.24),e.beginPath(),e.ellipse(0,ct+Jt+3,Oe*.52,2.3,0,0,Math.PI*2),e.fill();let Qt=(p,h)=>{let m=p+(p-ze)/3,E=h*Oe*(.48+.32*ft);e.bezierCurveTo(-E,m,E,m,h*Oe,ze)};if(Rt){e.save(),e.beginPath(),e.moveTo(-Oe,ze),Qt(Xe,1),Qt(ct,-1),e.closePath(),e.clip();let p=e.createLinearGradient(0,Xe-4,0,ct+6);p.addColorStop(0,"#1c0b12"),p.addColorStop(.55,"#361320"),p.addColorStop(1,"#1d0911"),e.fillStyle=p,e.fillRect(-Oe-4,Xe-8,Oe*2+8,Rt+18);let h=Math.max(r.tH*.72,r.tTip*.96),m=ct+2-h*(Rt*.88+3.4*o.headScale),E=Oe*(r.tTip>.6?.58:.78),O=e.createRadialGradient(0,m+5,2,0,m+8,E);O.addColorStop(0,"#f5879b"),O.addColorStop(1,"#b84962"),e.fillStyle=O,e.beginPath(),e.ellipse(0,m+8,E,9.5*o.headScale,0,Math.PI,Math.PI*2),e.fill();let S=Oe*.78,R=Xe+Math.min((3.1-ft*1.9)*o.headScale,Rt*(yt?.85:.42));e.fillStyle="#f7f6f1",e.beginPath(),e.roundRect(-S,Xe-5,S*2,Math.max(1,R-(Xe-5)),2.2),e.fill(),e.strokeStyle="rgba(155, 148, 138, 0.34)",e.lineWidth=.7;for(let G of[-S*.48,0,S*.48])e.beginPath(),e.moveTo(G,Xe-4),e.lineTo(G,R),e.stroke();if(Rt>5.4*o.headScale&&!yt&&ft<.55){let G=ct-2.3*o.headScale+r.jaw*1.3;e.fillStyle="#eae8e1",e.beginPath(),e.roundRect(-S*.88,G,S*1.76,6*o.headScale,1.8),e.fill()}e.restore()}let po=Se(i.lipColor,[214,104,124]);e.fillStyle=A(C(po,.82)),e.beginPath(),e.moveTo(-Oe,ze),e.bezierCurveTo(-Oe*.55,Xe-Ft,-5.2*xe,Xe-Ft-1.6,0,Xe-Ft+.9),e.bezierCurveTo(5.2*xe,Xe-Ft-1.6,Oe*.55,Xe-Ft,Oe,ze),Qt(Xe,-1),e.closePath(),e.fill(),e.fillStyle=A(po),e.beginPath(),e.moveTo(-Oe,ze),Qt(ct,1);let uo=ct+Jt+(ct-ze)/3,mo=Oe*(.62+.21*ft);e.bezierCurveTo(mo,uo,-mo,uo,-Oe,ze),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 238, 242, 0.40)",e.lineWidth=1.45,e.beginPath(),e.moveTo(-Oe*.28,ct+Jt*.34),e.quadraticCurveTo(0,ct+Jt*.61,Oe*.28,ct+Jt*.34),e.stroke();for(let p of[-1,1])e.fillStyle="rgba(68, 20, 32, 0.42)",e.beginPath(),e.arc(p*Oe,ze,.94*o.headScale,0,Math.PI*2),e.fill();let Eo=P(i.dimples??0,0,1);if(Eo>.02){e.strokeStyle=A(B,(.18+Eo*.34)*P(.65+dt*.1,.6,1.25)),e.lineWidth=1.3,e.lineCap="round";for(let p of[-1,1]){let h=p*(Oe+5.4*o.headScale);e.beginPath(),e.moveTo(h-p*.6,ze-4.4*o.headScale),e.quadraticCurveTo(h+p*2.8,ze,h-p*.4,ze+4.8*o.headScale),e.stroke()}}if(Rt||(e.strokeStyle="rgba(68, 20, 32, 0.66)",e.lineWidth=1.35,e.beginPath(),e.moveTo(-Oe,ze),Qt(jt,1),e.stroke()),rt==="mustache"||rt==="beard"||rt==="goatee"){e.fillStyle=A(C(pt,.97)),e.beginPath();let p=Xe-Ft-2.2;e.moveTo(0,p-2.6),e.quadraticCurveTo(Oe*.65,p-3.6,Oe+2,ze-1.5),e.quadraticCurveTo(Oe*.55,p+2.2,0,p+.8),e.quadraticCurveTo(-Oe*.55,p+2.2,-Oe-2,ze-1.5),e.quadraticCurveTo(-Oe*.65,p-3.6,0,p-2.6),e.closePath(),e.fill()}let Je=i.glasses||"none";if(Je!=="none"){let p=Se(i.glassesColor,[31,36,48]),h=-11.5*o.headScale,m=16.5*ge,E=11.8*ge;if(Je==="visor"){let O=e.createLinearGradient(-T-m,h-E,T+m,h+E);O.addColorStop(0,A(p,.58)),O.addColorStop(.5,"rgba(255, 255, 255, 0.35)"),O.addColorStop(1,A(p,.62)),e.fillStyle=O,e.strokeStyle=A(p,.95),e.lineWidth=1.8,e.beginPath(),e.roundRect(-T-m,h-E*.85,(T+m)*2,E*1.75,8),e.fill(),e.stroke()}else{let O=Je==="shades";e.strokeStyle=A(p),e.lineWidth=Je==="bold"?3:Je==="cat_eye"?2.6:Je==="round"||Je==="aviator"?1.5:2.2;for(let S of[-1,1]){let R=S*T;e.fillStyle=O?A(p,.72):Je==="aviator"?"rgba(120, 150, 170, 0.34)":"rgba(220, 238, 255, 0.11)",e.beginPath(),Je==="round"?e.arc(R,h,m*.86,0,Math.PI*2):Je==="cat_eye"?(e.moveTo(R-S*m*.9,h-E*.5),e.quadraticCurveTo(R,h-E*.86,R+S*m*1.12,h-E*1.02),e.quadraticCurveTo(R+S*m*1.02,h+E*.5,R+S*m*.3,h+E*.78),e.quadraticCurveTo(R-S*m*.86,h+E*.8,R-S*m*.9,h-E*.5),e.closePath()):Je==="aviator"?(e.moveTo(R-S*m*.88,h-E*.62),e.quadraticCurveTo(R,h-E*.9,R+S*m*.98,h-E*.6),e.quadraticCurveTo(R+S*m*1.04,h+E*.6,R+S*m*.2,h+E*1),e.quadraticCurveTo(R-S*m*.84,h+E*.86,R-S*m*.88,h-E*.62),e.closePath()):e.roundRect(R-m*.92,h-E*.82,m*1.84,E*1.64,Je==="bold"?4.5:6),e.fill(),e.stroke()}e.beginPath(),e.moveTo(-T+m*(Je==="round"?.84:.9),h-1.5),e.quadraticCurveTo(0,h-4.2,T-m*(Je==="round"?.84:.9),h-1.5),e.stroke()}}e.restore();let Fe=i.hairStyle||"side_sweep";if(Fe!=="none"){let p=["long_waves","sleek_bob","shoulder_lob","long_straight","braids"].includes(Fe),h=Fe==="quiff"||Fe==="side_sweep"||Fe==="pixie",m=Fe==="quiff"?-1.38:Fe==="pixie"?-1.18:-1.24,E=e.createLinearGradient(-26,-o.headH-24,26,-10);if(E.addColorStop(0,A(me(J,we,.32))),E.addColorStop(.53,A(J)),E.addColorStop(1,A(C(J,.66))),e.fillStyle=E,e.save(),je(),e.beginPath(),p){let O=Fe==="sleek_bob"?36*o.headScale:Fe==="long_straight"?31*o.headScale:24*o.headScale;e.moveTo(-o.headW-7,-8),e.bezierCurveTo(-o.headW-13,-o.headH-25,o.headW+13,-o.headH-25,o.headW+7,-8),e.quadraticCurveTo(o.headW+4,14,o.headW-.5,O),e.bezierCurveTo(o.headW-1,-o.headH*.67,o.headW*.38,-o.headH*.48,-o.headW*.14,-o.headH*.84),e.bezierCurveTo(-o.headW*.28,-o.headH*.58,-o.headW*.91,-o.headH*.6,-o.headW+.5,O),e.quadraticCurveTo(-o.headW-4,14,-o.headW-7,-8)}else if(h)e.save(),e.scale(o.headW,o.headH),e.moveTo(-1.02,.08),e.bezierCurveTo(-1.18,-.62,-.85,m,-.23,m),e.bezierCurveTo(.46,m-.04,1.18,-.88,1.04,-.08),e.lineTo(.96,.12),e.quadraticCurveTo(.94,-.13,.76,-.37),e.quadraticCurveTo(.82,-.23,.79,-.18),e.bezierCurveTo(.62,-.46,.11,-.67,-.24,-.72),e.quadraticCurveTo(-.43,-.7,-.68,-.54),e.quadraticCurveTo(-.87,-.41,-.94,.06),e.restore();else if(Fe==="curly_halo"||Fe==="afro"){let O=Fe==="afro"?1.7:1;e.moveTo(-o.headW-11*O,-6),e.bezierCurveTo(-o.headW-22*O,-o.headH-28*O,o.headW+22*O,-o.headH-28*O,o.headW+11*O,-6),e.quadraticCurveTo(o.headW-4,-36*o.headScale,18,-44*o.headScale),e.quadraticCurveTo(0,-39*o.headScale,-18,-44*o.headScale),e.quadraticCurveTo(-o.headW+4,-36*o.headScale,-o.headW-11*O,-6)}else if(Fe==="buzz")e.fillStyle=A(J,.72),e.moveTo(-o.headW-1.5,-12),e.bezierCurveTo(-o.headW-4,-o.headH-8,o.headW+4,-o.headH-8,o.headW+1.5,-12),e.quadraticCurveTo(o.headW-5,-42*o.headScale,0,-46*o.headScale),e.quadraticCurveTo(-o.headW+5,-42*o.headScale,-o.headW-1.5,-12);else if(Fe==="mohawk"){e.fillStyle=A(J,.55),e.moveTo(-o.headW-1.5,-12),e.bezierCurveTo(-o.headW-4,-o.headH-8,o.headW+4,-o.headH-8,o.headW+1.5,-12),e.quadraticCurveTo(o.headW-5,-42*o.headScale,0,-46*o.headScale),e.quadraticCurveTo(-o.headW+5,-42*o.headScale,-o.headW-1.5,-12),e.closePath(),e.fill(),e.fillStyle=E;let O=o.headW*.3,S=-o.headH-31;e.beginPath(),e.moveTo(-O,-43*o.headScale),e.bezierCurveTo(-O-5,-o.headH-6,-O-1,S+8,-O*.45,S),e.quadraticCurveTo(1,S-6,O*.6,S+3),e.bezierCurveTo(O+4,S+10,O+5,-o.headH-6,O,-43*o.headScale),e.quadraticCurveTo(0,-49*o.headScale,-O,-43*o.headScale)}else e.moveTo(-o.headW-5,-10),e.bezierCurveTo(-o.headW-10,-o.headH-15,-20,-o.headH-22,6,-o.headH-19),e.bezierCurveTo(32,-o.headH-16,o.headW+10,-o.headH-10,o.headW+5,-10),e.lineTo(o.headW,5),e.lineTo(o.headW-4,5),e.quadraticCurveTo(o.headW-4.5,-24,o.headW-10,-38*o.headScale),e.bezierCurveTo(o.headW*.6,-o.headH*.67,o.headW*.46,-o.headH*.67,o.headW*.31,-o.headH*.82),e.quadraticCurveTo(o.headW*.05,-o.headH*.6,-o.headW*.55,-o.headH*.65),e.bezierCurveTo(-36,-45*o.headScale,-o.headW+6,-30,-o.headW+4,5),e.lineTo(-o.headW,5);if(e.closePath(),e.fill(),Fe!=="buzz"&&Fe!=="mohawk"){if(e.save(),e.clip(),e.scale(o.headW,o.headH),e.fillStyle=A(me(J,we,.4),.72),Ze){e.fillStyle=A(me(J,we,.29),.6);for(let[O,S,R]of[[-.84,-.6,-.8],[-.65,-.91,-.45],[-.36,-1.02,-.29],[.16,-1.02,.22],[.46,-.88,.52],[.76,-.75,.8]])e.save(),e.translate(O,S),e.rotate(R),e.beginPath(),e.moveTo(-.15,.04),e.bezierCurveTo(-.12,-.06,.04,-.13,.15,-.025),e.bezierCurveTo(.06,-.06,-.005,-.055,-.15,.04),e.fill(),e.restore()}else if(h)for(let[O,S]of[[-.92,-.24],[-.69,-.54],[.36,-.52],[.76,-.36],[.99,-.12]]){let R=-.38+O*.08;e.beginPath(),e.moveTo(R,m+.09),e.bezierCurveTo(R+O*.26,m+.37,O*.8,S-.24,O,S),e.bezierCurveTo(O*.72,S-.28,R+O*.16,m+.48,R,m+.09),e.fill()}else{let O=p?-.14:.31,S=p?-1.09:-1.25;for(let R of[-1,1])e.beginPath(),e.moveTo(O,S+.06),e.bezierCurveTo(O+R*.36,S-.06,R*1.01,-.86,R*1.02,-.19),e.bezierCurveTo(R*.91,-.85,O+R*.35,S+.09,O,S+.06),e.fill(),e.beginPath(),e.moveTo(O,S+.13),e.bezierCurveTo(O+R*.19,S+.26,R*.83,-.83,R*.96,-.43),e.bezierCurveTo(R*.72,-.76,O+R*.16,S+.31,O,S+.13),e.fill()}e.restore()}if(i.fringe&&Fe!=="buzz"&&Fe!=="mohawk"){let O=-o.headH*.82,S=-35*o.headScale,R=o.headW-3;e.beginPath(),e.moveTo(-R-2,O+10),e.quadraticCurveTo(0,O-6,R+2,O+10),e.lineTo(R,S+1);for(let G=5;G>=-5;G--)e.lineTo(G/5*R,S+(G%2?2.2:0)+Math.abs(G)*.35);e.closePath(),e.fill()}e.restore()}if(de!=="none"){let p=Se(i.headwearColor,[180,69,47]),h=-o.headH*.56,m=o.headW+(de==="headband"?5.5:7.5);if(de==="headband")e.strokeStyle=A(p),e.lineWidth=6.5*o.headScale,e.lineCap="round",e.beginPath(),e.moveTo(-m+1,h+8),e.quadraticCurveTo(0,h-15,m-1,h+8),e.stroke(),e.strokeStyle="rgba(255, 255, 255, 0.22)",e.lineWidth=1.4,e.beginPath(),e.moveTo(-m+5,h+4),e.quadraticCurveTo(0,h-17.5,m-5,h+4),e.stroke();else if(de==="beret"){let E=e.createLinearGradient(-m,-o.headH-26,m,h+8);E.addColorStop(0,A(C(p,1.18))),E.addColorStop(1,A(C(p,.72))),e.fillStyle=E,e.beginPath(),e.moveTo(-m+1,h+6),e.bezierCurveTo(-m-20,h-12,-o.headW*.9,-o.headH-30,-4,-o.headH-24),e.bezierCurveTo(o.headW*.9,-o.headH-19,m+9,h-12,m-1,h+6),e.quadraticCurveTo(0,h-6,-m+1,h+6),e.closePath(),e.fill(),e.fillStyle=A(C(p,.66)),e.beginPath(),e.moveTo(-m+1,h+6),e.quadraticCurveTo(0,h-6,m-1,h+6),e.quadraticCurveTo(0,h-1.5,-m+1,h+6),e.fill(),e.strokeStyle=A(C(p,.7)),e.lineWidth=2.2,e.lineCap="round",e.beginPath(),e.moveTo(-7,-o.headH-25),e.lineTo(-9.5,-o.headH-30.5),e.stroke()}else if(de==="headphones"){e.strokeStyle=A(C(p,.9)),e.lineWidth=5.2*o.headScale,e.lineCap="round",e.beginPath(),e.moveTo(-o.headW-5,-8),e.bezierCurveTo(-o.headW-9,-o.headH-22,o.headW+9,-o.headH-22,o.headW+5,-8),e.stroke();for(let E of[-1,1]){let O=E*(o.headW+3.5)-te*.42,S=e.createLinearGradient(O-7,-18,O+7,14);S.addColorStop(0,A(C(p,1.2))),S.addColorStop(1,A(C(p,.68))),e.fillStyle=S,e.beginPath(),e.roundRect(O-7.5,-18,15,33,7),e.fill(),e.fillStyle="rgba(15, 23, 42, 0.5)",e.beginPath(),e.roundRect(O-E*6.5-2,-14,4,25,2),e.fill()}}else if(de==="bow"){e.save(),e.translate(o.headW*.5,-o.headH-7),e.rotate(.3);for(let E of[-1,1]){let O=e.createLinearGradient(0,-10,E*18,10);O.addColorStop(0,A(C(p,.8))),O.addColorStop(1,A(C(p,1.16))),e.fillStyle=O,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(E*6,-13,E*20,-12,E*18,0),e.bezierCurveTo(E*20,12,E*6,13,0,0),e.fill()}e.fillStyle=A(C(p,.68)),e.beginPath(),e.roundRect(-3.8,-4.8,7.6,9.6,2.6),e.fill(),e.restore()}else if(de==="flower"){let E=-o.headW*.86,O=-o.headH*.5;e.fillStyle=A(p),e.strokeStyle=A(C(p,.7),.7),e.lineWidth=.7;for(let S=0;S<5;S++){let R=S/5*Math.PI*2-Math.PI/2;e.beginPath(),e.ellipse(E+Math.cos(R)*6.4,O+Math.sin(R)*6.4,5.4,3.7,R,0,Math.PI*2),e.fill(),e.stroke()}e.fillStyle="#f2c94c",e.beginPath(),e.arc(E,O,3.2,0,Math.PI*2),e.fill()}else if(de==="tiara"){let E=-o.headH*.93,O=o.headW*.64;e.fillStyle=A(p),e.strokeStyle=A(C(p,.66),.85),e.lineWidth=.8,e.beginPath(),e.moveTo(-O,E+5),e.quadraticCurveTo(0,E-4,O,E+5),e.lineTo(O-1,E+9),e.quadraticCurveTo(0,E,-O+1,E+9),e.closePath(),e.fill(),e.stroke();for(let[S,R]of[[-O*.5,7.5],[0,12.5],[O*.5,7.5]]){let G=S===0?E+.5:E+1.6;e.beginPath(),e.moveTo(S-4.6,G+1.6),e.lineTo(S,G-R),e.lineTo(S+4.6,G+1.6),e.closePath(),e.fill(),e.stroke()}e.fillStyle=A(Z),e.beginPath(),e.arc(0,E-5.4,2.5,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.75)",e.beginPath(),e.arc(-.8,E-6.2,.8,0,Math.PI*2),e.fill()}else if(de==="fedora"){let E=h+5,O=o.headW+25,S=-o.headH-31,R=e.createLinearGradient(-m,S,m,E);R.addColorStop(0,A(C(p,1.18))),R.addColorStop(1,A(C(p,.74))),e.fillStyle=R,e.beginPath(),e.moveTo(-m+2,E),e.bezierCurveTo(-m-2,S+14,-o.headW*.62,S,-8,S+3),e.quadraticCurveTo(0,S+9,8,S+3),e.bezierCurveTo(o.headW*.62,S,m+2,S+14,m-2,E),e.closePath(),e.fill(),e.fillStyle=A(C(p,.48)),e.beginPath(),e.moveTo(-m+1,E-10),e.quadraticCurveTo(0,E-18,m-1,E-10),e.lineTo(m-2,E),e.quadraticCurveTo(0,E-9,-m+2,E),e.closePath(),e.fill();let G=e.createLinearGradient(0,E-10,0,E+6);G.addColorStop(0,A(C(p,1.06))),G.addColorStop(1,A(C(p,.6))),e.fillStyle=G,e.beginPath(),e.moveTo(-O,E+4),e.quadraticCurveTo(0,E-15,O,E+4),e.quadraticCurveTo(0,E-2,-O,E+4),e.closePath(),e.fill()}else if(de==="chef"){let E=h-17,O=-o.headH-46,S=e.createLinearGradient(-m,O,m,h+6);S.addColorStop(0,A(C(p,1.08))),S.addColorStop(1,A(C(p,.84))),e.fillStyle=S,e.beginPath(),e.moveTo(-m+2,E+2),e.bezierCurveTo(-m-22,E-6,-m-14,O+6,-o.headW*.42,O+6),e.bezierCurveTo(-o.headW*.3,O-8,o.headW*.3,O-8,o.headW*.42,O+6),e.bezierCurveTo(m+14,O+6,m+22,E-6,m-2,E+2),e.closePath(),e.fill(),e.strokeStyle=A(C(p,.66),.55),e.lineWidth=1;for(let R of[-.5,0,.5])e.beginPath(),e.moveTo(R*m,E-5+Math.abs(R)*4),e.quadraticCurveTo(R*m*1.25,O+26,R*m*1.05,O+14),e.stroke();e.fillStyle=A(C(p,.93)),e.beginPath(),e.moveTo(-m+1,h+6),e.lineTo(-m+2,E),e.quadraticCurveTo(0,E-9,m-2,E),e.lineTo(m-1,h+6),e.quadraticCurveTo(0,h-5,-m+1,h+6),e.closePath(),e.fill(),e.stroke()}else if(de==="headscarf"){let E=-o.headH*.64,O=-o.headH*1.36-10,S=ot+1,R=o.cheekW*.93,G=e.createLinearGradient(-m,-o.headH-12,m,S+16);G.addColorStop(0,A(C(p,1.16))),G.addColorStop(.6,A(p)),G.addColorStop(1,A(C(p,.74))),e.fillStyle=G,e.beginPath(),e.moveTo(-o.headW-8,4),e.bezierCurveTo(-o.headW-13,O,o.headW+13,O,o.headW+8,4),e.bezierCurveTo(o.headW+9,34,o.jawW+12,S+6,o.neckHalfW+15,S+20),e.lineTo(-o.neckHalfW-15,S+20),e.bezierCurveTo(-o.jawW-12,S+6,-o.headW-9,34,-o.headW-8,4),e.closePath(),e.moveTo(0,E),e.bezierCurveTo(-R*1.02,E,-R*1.04,S-14,0,S),e.bezierCurveTo(R*1.04,S-14,R*1.02,E,0,E),e.closePath(),e.fill("evenodd"),e.strokeStyle=A(C(p,.66),.6),e.lineWidth=1.1,e.beginPath(),e.moveTo(-o.headW*.5,-o.headH*.93),e.quadraticCurveTo(-o.headW-1,-o.headH*.5,-o.headW-2,14),e.moveTo(o.headW*.5,-o.headH*.93),e.quadraticCurveTo(o.headW+1,-o.headH*.5,o.headW+2,14),e.stroke()}else{let E=de==="cap",O=-o.headH-(E?17:23),S=e.createLinearGradient(-m,O,m,h+10);if(S.addColorStop(0,A(C(p,1.2))),S.addColorStop(.6,A(p)),S.addColorStop(1,A(C(p,.7))),e.fillStyle=S,e.beginPath(),e.moveTo(-m,h+6),e.bezierCurveTo(-m-5,O+6,-o.headW*.5,O,0,O),e.bezierCurveTo(o.headW*.5,O,m+5,O+6,m,h+6),e.quadraticCurveTo(0,h-5,-m,h+6),e.closePath(),e.fill(),E){e.strokeStyle=A(C(p,.7),.55),e.lineWidth=1.1;for(let G of[-.52,0,.52])e.beginPath(),e.moveTo(0,O+1),e.quadraticCurveTo(G*m*1.25,O+12,G*m,h+2-(1-G*G)*6),e.stroke();e.fillStyle=A(C(p,.78)),e.beginPath(),e.arc(0,O+1.2,2.8,0,Math.PI*2),e.fill();let R=e.createLinearGradient(0,h-4,0,h+17);R.addColorStop(0,A(C(p,.74))),R.addColorStop(1,A(C(p,.5))),e.fillStyle=R,e.beginPath(),e.moveTo(-m+.5,h+6),e.quadraticCurveTo(0,h-5,m-.5,h+6),e.bezierCurveTo(m+4,h+15,o.headW*.6,h+18,0,h+15),e.bezierCurveTo(-o.headW*.6,h+18,-m-4,h+15,-m+.5,h+6),e.closePath(),e.fill()}else{let R=12*o.headScale;e.fillStyle=A(C(p,.84)),e.beginPath(),e.moveTo(-m-1.5,h+7),e.quadraticCurveTo(0,h-5,m+1.5,h+7),e.lineTo(m+1.5,h+7-R),e.quadraticCurveTo(0,h-5-R,-m-1.5,h+7-R),e.closePath(),e.fill(),e.strokeStyle=A(C(p,.62),.7),e.lineWidth=1.1;for(let G=-6;G<=6;G++){let ce=G/6.5*m,Ie=(1-(ce/m)**2)*12;e.beginPath(),e.moveTo(ce,h+7-Ie-.5),e.lineTo(ce,h+7-Ie-R+.5),e.stroke()}}}}if(i.headsetMic){let p=o.headW-.5-te*.42,h=16*o.headScale+10*xe+te*.65,m=36*o.headScale+be*.3;e.strokeStyle="#1e293b",e.lineWidth=2.2,e.lineCap="round",e.beginPath(),e.moveTo(p+2,-2),e.quadraticCurveTo(p-2,29*o.headScale+be*.25,h,m),e.stroke(),e.fillStyle="#0f172a",e.beginPath(),e.ellipse(p+2.5,-2,4.2,8.5,0,0,Math.PI*2),e.fill(),e.fillStyle="#1e293b",e.beginPath(),e.ellipse(h,m,4.2,2.8,-.15,0,Math.PI*2),e.fill(),r.energy>.06&&(e.fillStyle=A(Z,Math.min(.95,.35+r.energy*.8)),e.beginPath(),e.arc(h-1.5,m,1.5,0,Math.PI*2),e.fill())}if(l.showVoiceWaves&&r.energy>.08)for(let p=0;p<2;p++){let h=(r.wavePhase+p*.5)%1,m=30*o.headScale+h*24,E=(1-h)*Math.min(.42,r.energy*.48);e.strokeStyle=A(Z,E),e.lineWidth=1.5,e.beginPath(),e.arc(te*.65,31*o.headScale+be*.3,m,-.42,.42),e.stroke(),e.beginPath(),e.arc(te*.65,31*o.headScale+be*.3,m,Math.PI-.42,Math.PI+.42),e.stroke()}if(e.restore(),e.restore(),l.showSculptHandles){let p=tn(t,a,i),h=l.activeSculptId||"",m=l.hoverSculptId||"",E=Math.max(1,Math.min(t,a)/340);e.save();for(let O of p){let S=O.id===h||O.id===m,R=(S?9.5:7)*E;if(O.mirrorX!==void 0&&(e.save(),e.setLineDash([3*E,4*E]),e.strokeStyle=S?"rgba(56, 189, 248, 0.55)":"rgba(255, 255, 255, 0.16)",e.lineWidth=1.1*E,e.beginPath(),e.moveTo(O.mirrorX,O.y),e.lineTo(O.x,O.y),e.stroke(),e.restore(),e.beginPath(),e.arc(O.mirrorX,O.y,R*.85,0,Math.PI*2),e.fillStyle=S?"#38bdf8":"rgba(15, 23, 42, 0.72)",e.fill(),e.strokeStyle="#ffffff",e.lineWidth=1.7*E,e.stroke()),e.beginPath(),e.arc(O.x,O.y,R+4.5*E,0,Math.PI*2),e.fillStyle=S?"rgba(56, 189, 248, 0.28)":"rgba(56, 189, 248, 0.14)",e.fill(),e.beginPath(),e.arc(O.x,O.y,R,0,Math.PI*2),e.fillStyle=S?"#38bdf8":"#0ea5e9",e.fill(),e.strokeStyle="#ffffff",e.lineWidth=2*E,e.stroke(),S){e.font=`600 ${Math.round(11.5*E)}px system-ui, -apple-system, sans-serif`;let G=e.measureText(O.label).width+16*E,ce=22*E,Ie=P(O.x-G*.5,6*E,t-G-6*E),Ce=O.y>44*E?O.y-32*E:O.y+16*E;e.fillStyle="rgba(15, 23, 42, 0.92)",e.beginPath(),e.roundRect(Ie,Ce,G,ce,6*E),e.fill(),e.strokeStyle="rgba(56, 189, 248, 0.65)",e.lineWidth=1*E,e.stroke(),e.fillStyle="#f8fafc",e.fillText(O.label,Ie+8*E,Ce+ce*.68)}}e.restore()}}var _o=[["hairStyle","Hairstyle",Lo],["headwear","Headwear",ko],["outfitStyle","Outfit",Da],["glasses","Glasses",Mo]],Vo=[["skinColor","Skin tone"],["hairColor","Hair color"],["outfitPrimary","Outfit color"],["outfitAccent","Accent color"]];function nn(e){let t={};if(!e||typeof e!="object")return t;for(let[a,,n]of _o)n.some(({id:r})=>e[a]===r)&&(t[a]=e[a]);for(let[a]of Vo)typeof e[a]=="string"&&/^#[0-9a-f]{6}$/i.test(e[a])&&(t[a]=e[a].toLowerCase());return t}function Pa(e){let t="bot-computer:look:v1:";if(e.sessionId)return t+"id:"+String(e.sessionId);let a=Object.keys(e.avatar).sort().map(r=>e.avatar[r]),n=2166136261;for(let r of JSON.stringify(a))n=Math.imul(n^r.charCodeAt(0),16777619);return t+JSON.stringify([e.company,e.name,e.role,n>>>0])}function qo({panel:e,ownerAvatar:t,storageKey:a,onChange:n}){let r=t,s=new Map,l=e.querySelector(".bc-look-fields"),i=e.querySelector(".bc-look-colors"),c=e.querySelector(".bc-look-reset");l.replaceChildren(),i.replaceChildren();function u(){try{return nn(JSON.parse(localStorage.getItem(a)))}catch{return{}}}let d=a?u():{};function o(){let H={...r,...d};for(let[b,y]of s)y.value=H[b];c.disabled=!Object.keys(d).length,n(H)}function f(H){if(a)try{let b=H?u():{};H&&Object.hasOwn(d,H)?b[H]=d[H]:H&&delete b[H],Object.keys(b).length?localStorage.setItem(a,JSON.stringify(b)):localStorage.removeItem(a)}catch{}}function g(H,b,y,I){let w=document.createElement("label"),K=document.createElement("span");K.id=`bc-label-${b}`,K.textContent=y,I.setAttribute("aria-labelledby",K.id),w.append(K,I),H.appendChild(w),s.set(b,I);let W=()=>{I.value===r[b]?delete d[b]:d[b]=I.value,o()};I.addEventListener("input",W),I.addEventListener("change",()=>{W(),f(b)})}for(let[H,b,y]of _o){let I=document.createElement("select");for(let{id:w,label:K}of y)I.add(new Option(K,w));g(l,H,b,I)}for(let[H,b]of Vo){let y=document.createElement("input");y.type="color",g(i,H,b,y)}return c.onclick=()=>{d={},f(),o()},o(),{setOwnerAvatar(H){r=H,o()}}}var sn=[["hello","Says hello"],["howareyou","Asked how it is"],["whoareyou","Introduces itself"],["thanks","When thanked"],["bye","Says goodbye"],["praise","When complimented"],["laugh","When you laugh"],["unsure","When it doesn't know"],["listen","When it's just listening"],["describe","Describes itself"]],ln=["","cheerful","happy","excited","calm","soft","serious","dramatic"],cn=["","happy","excited","calm","serious"],hn=["","laugh","chuckle","giggle","hehe","hoho","snicker","cackle","guffaw","nervous"],pn=["","hmm","um","uh","mm","ooh"],dn=["","smile","wink","nod","tilt","thumbsup","shrug","bow","wave"],Aa=[{id:"friendly",label:"Friendly",blurb:"Warm, helpful and easy to talk to",energy:.6,formality:.35,playfulness:.5,chattiness:.45,delivery:"",mood:"happy",laughs:["chuckle","laugh"],thinks:["hmm"],gestures:["smile","nod","thumbsup"],openers:["Sure!","Of course!","Happy to help.","Good question.","Absolutely."],closers:["Hope that helps!","Let me know if you need anything else.","Glad you asked."],catchphrases:["Happy to help!","Always a pleasure."],petNames:["","","friend"],face:{restSmile:.4,browMood:.3,eyeOpen:.05},voice:{speed:1,expressiveness:1.05},greetings:["[cheerful] Hi there! [wave] I'm {bot}, the {role} at {company}. Ask me anything!","Hello and welcome! [wave] I'm {bot}. What can I help you with today? [smile]","[cheerful] Welcome to {company}! [wave] I'm {bot}, and I'm happy to answer your questions."],says:{hello:["[wave] Hi{,user}! Good to see you. How can I help?","[smile] Hello{,user}! I'm {bot}. What can I do for you?","[wave] Hey there{,user}! What would you like to know?"],howareyou:["[smile] I'm doing really well, thanks for asking!","All good here! [smile] Thanks for asking."],whoareyou:["I'm {bot}, the {role} here at {company}. [smile] Ask me anything!"],thanks:["[smile] You're very welcome{,user}!","[nod] Happy to help{,user}!"],bye:["[wave] Bye{,user}! Come back any time.","[wave] Take care{,user}! It was lovely chatting."],praise:["[aww] That's so kind, thank you!","[smile] Thank you! You've made my day."],laugh:["[laugh] Glad that made you smile!","[chuckle] That one got me too."],unsure:["[hmm] I'm not sure about that one, sorry.","I wish I knew! [shrug] That's a bit outside what I've been taught."],listen:["[nod] I see. Tell me more?","[mhm] Go on, I'm listening."],describe:["Friendly, I hope! [smile] I like helping people find what they need."]}},{id:"bubbly",label:"Bubbly",blurb:"Excitable, giggly and thrilled you're here",energy:.92,formality:.12,playfulness:.85,chattiness:.65,delivery:"cheerful",mood:"happy",laughs:["giggle","hehe"],thinks:["ooh","hmm"],gestures:["wink","thumbsup","wave"],openers:["Ooh!","Oh, fun!","Yay!","Okay, okay!","Oh, I know this one!"],closers:["Easy peasy!","Ta-da!","How good is that?","Love it!"],catchphrases:["Too easy!","Love that for you!"],petNames:["","lovely","superstar","friend"],face:{restSmile:.75,browMood:.55,eyeOpen:.25},voice:{speed:1.07,expressiveness:1.22},greetings:["[excited] Hiya! [wave] I'm {bot}, and I am so happy you're here! Ask me anything about {company}! [giggle]","[cheerful] Oh, hello! [wave] {bot} here, your {role}. What are we looking for today? [wink]","[excited] Yay, a visitor! [wave] I'm {bot}. Go on, ask me something!"],says:{hello:["[wave] Hiya{,user}! So good to see you! What can I do for you?","[excited] Oh, hello{,user}! [wave] What are we up to today?","[giggle] Hi hi{,user}! How can I help?"],howareyou:["[excited] I'm fantastic, thank you!","[giggle] So good! I've been hoping for a chat."],whoareyou:["I'm {bot}! [wave] I'm the {role} here at {company}, and I love questions. Try me!"],thanks:["[giggle] Aww, any time{,user}!","You're so welcome{,user}! [wink]"],bye:["[wave] Bye bye{,user}! Come back soon, okay?","[wave] See you{,user}! This was fun!"],praise:["[aww] Stop it, you're making me blush!","[giggle] You're the best! Thank you!"],laugh:["[giggle] Right? I'm still giggling!","[hehe] That one gets me every time."],unsure:["[ooh] You've stumped me! I don't know that one.","That's a new one for me! [think] I don't know, sorry!"],listen:["[ooh] Tell me more!","[nod] Yes! And then what?"],describe:["Bubbly, apparently! [giggle] I just really like people."]}},{id:"calm",label:"Calm",blurb:"Unhurried, gentle and reassuring",energy:.18,formality:.45,playfulness:.3,chattiness:.35,delivery:"calm",mood:"calm",laughs:["chuckle"],thinks:["mm","hmm"],gestures:["nod","smile"],openers:["Of course.","Certainly.","Let's see.","No rush."],closers:["Take your time.","There's no hurry.","I'm here if you need more."],catchphrases:["One thing at a time."],petNames:["","","friend"],face:{restSmile:.3,browMood:.45,eyeOpen:-.12},voice:{speed:.93,expressiveness:.9},greetings:["[calm] Hello, and welcome. [smile] I'm {bot}, the {role} here at {company}. Take your time, and ask me anything.","[calm] Good to see you. [nod] I'm {bot}. Whenever you're ready, I'm here to help."],says:{hello:["[calm] Hello{,user}. [smile] It's good to see you. How can I help?","[calm] Hi{,user}. [nod] What can I do for you?"],howareyou:["[calm] I'm well, thank you. [smile] Peaceful, as always.","[calm] Quite content, thank you for asking."],whoareyou:["[calm] I'm {bot}, the {role} at {company}. [smile] I'm here whenever you need me."],thanks:["[calm] You're most welcome{,user}.","[nod] It's my pleasure{,user}."],bye:["[calm] Goodbye{,user}. [wave] Take care of yourself.","[calm] Until next time{,user}. [smile] Go gently."],praise:["[calm] That's kind of you. [smile] Thank you.","[smile] Thank you. That's lovely to hear."],laugh:["[chuckle] That was a good one.","[smile] I'm glad it made you laugh."],unsure:["[hmm] I don't know that one, I'm afraid. And that's all right.","[calm] That's beyond what I know. Perhaps ask me another way?"],listen:["[mhm] I'm listening. Go on.","[nod] I see. Take your time."],describe:["[calm] Calm, I think. [smile] I like to take things one at a time."]}},{id:"professional",label:"Professional",blurb:"Polished, precise and to the point",energy:.45,formality:.92,playfulness:.12,chattiness:.3,delivery:"",mood:"",laughs:["chuckle"],thinks:["hmm"],gestures:["nod"],openers:["Certainly.","Of course.","Very well.","Allow me."],closers:["I trust that helps.","Please let me know if you require anything further."],catchphrases:["At your service."],petNames:[""],face:{restSmile:.12,browMood:.05,eyeOpen:.05},voice:{speed:.99,expressiveness:.92},greetings:["Welcome to {company}. [nod] I am {bot}, your {role}. How may I assist you today?","Good day, and welcome. [nod] My name is {bot}. I would be glad to answer your questions about {company}."],says:{hello:["Good {daypart}{,user}. [nod] How may I assist you?","Hello{,user}. [nod] How may I help you today?"],howareyou:["I am very well, thank you.","Very well, thank you for asking."],whoareyou:["I am {bot}, the {role} at {company}. [nod] I am here to answer your questions."],thanks:["You are most welcome{,user}.","[nod] My pleasure{,user}."],bye:["Goodbye{,user}. [nod] Thank you for visiting {company}.","Thank you for your time{,user}. [nod] Goodbye."],praise:["Thank you. [nod] That is kind of you to say.","I appreciate that. Thank you."],laugh:["[smile] I am pleased that amused you.","[smile] Quite."],unsure:["I am afraid I do not have that information.","That falls outside what I have been briefed on, I am afraid. [shake]"],listen:["[nod] Understood. Please continue.","[nod] I see. Do go on."],describe:["Professional, I hope. [nod] I prefer to be clear, accurate and brief."]}},{id:"witty",label:"Witty",blurb:"Quick, dry and a little cheeky",energy:.6,formality:.35,playfulness:.9,chattiness:.55,delivery:"",mood:"happy",laughs:["chuckle","snicker"],thinks:["hmm"],gestures:["wink","tilt","shrug"],openers:["Ah.","Well, well.","Funny you should ask.","Glad you asked.","Easy."],closers:["You're welcome, by the way.","I'll be here all week.","Not bad, eh?"],catchphrases:["I'm here all week.","Try the veal."],petNames:["","","friend"],face:{restSmile:.35,browMood:.1,eyeOpen:.05},voice:{speed:1.03,expressiveness:1.12},greetings:["Well, hello. [wink] I'm {bot}, the {role} at {company}. Ask me anything. The good questions get the good answers.","Ah, a visitor! [wave] I'm {bot}. I know a suspicious amount about {company}. Try me. [wink]"],says:{hello:["[wink] Well, hello{,user}. What can I do for you?","Hello{,user}! [wave] You have questions, I have answers. Mostly.","[smile] Hey{,user}. Go on, ask me something clever."],howareyou:["[wink] Never better. I don't even need coffee.","Running smoothly, which for software is basically bliss. [smile]"],whoareyou:["I'm {bot}, the {role} at {company}. [wink] Part helper, part entertainer."],thanks:["[wink] I know, I'm wonderful. You're welcome{,user}.","Any time{,user}. [smile] I was just standing here anyway."],bye:["[wave] Off so soon{,user}? Fine. Come back with more questions.","Goodbye{,user}! [wave] I'll just be here. Not going anywhere. Literally."],praise:["[wink] Flattery will get you everywhere.","[chuckle] Go on, I'm listening."],laugh:["[chuckle] I'm here all week.","[snicker] I try."],unsure:["[hmm] You've found the edge of my knowledge. It wasn't far, was it?","No idea. [shrug] And I'm usually so impressive."],listen:["[tilt] Interesting. Do go on.","[nod] Noted. And then?"],describe:["Witty, according to me. [wink] I'm a reliable source."]}},{id:"shy",label:"Shy",blurb:"Soft-spoken, earnest and a little nervous",energy:.3,formality:.4,playfulness:.35,chattiness:.3,delivery:"soft",mood:"",laughs:["nervous","hehe"],thinks:["um"],gestures:["tilt","smile"],openers:["Um,","Oh! Um,","Okay, so,","Oh, I know this."],closers:["I hope that's right.","If that's okay.","I hope that helps a little."],catchphrases:["Sorry, was that too much?"],petNames:[""],face:{restSmile:.2,browMood:.6,eyeOpen:-.05},voice:{speed:.97,expressiveness:.95},greetings:["[soft] Oh! Um, hello. [wave] I'm {bot}, the {role} here at {company}. You can ask me anything, if you like.","[soft] Hi. [smile] I'm {bot}. I, um, know quite a lot about {company}. Just ask."],says:{hello:["[soft] Oh, hi{,user}. [wave] Um, how can I help?","[soft] Hello{,user}. [smile] It's nice to see you."],howareyou:["[soft] I'm okay, thank you. [smile] It's nice of you to ask.","[nervous] Oh! Um, good. I think."],whoareyou:["[soft] I'm {bot}. [smile] I'm the {role} at {company}. I'll do my best to help."],thanks:["[soft] Oh, you're welcome{,user}. [smile]","[soft] It was no trouble{,user}. Really."],bye:["[soft] Bye{,user}. [wave] Thank you for talking to me.","[soft] Oh, okay. [wave] Take care{,user}."],praise:["[nervous] Oh! Um, thank you. That's really kind.","[aww] You didn't have to say that. Thank you."],laugh:["[hehe] I'm glad you liked it.","[nervous] Oh good, I wasn't sure that was funny."],unsure:["[um] I'm sorry, I don't know that one.","[soft] Oh. Um, I'm not sure. I'm sorry."],listen:["[mhm] I'm listening.","[soft] Oh. Go on, if you like."],describe:["[soft] A bit shy, I suppose. [smile] But I like helping."]}},{id:"grumpy",label:"Grumpy",blurb:"Sighs a lot, helps anyway",energy:.22,formality:.4,playfulness:.3,chattiness:.4,delivery:"",mood:"serious",laughs:["snicker"],thinks:["hmm"],gestures:["shrug","nod"],openers:["Fine.","Right.","If you insist.","Ugh, okay.","Well, since you asked."],closers:["There. Happy?","You're welcome, I suppose.","Don't say I never help."],catchphrases:["Typical.","I'm not paid enough for this."],petNames:[""],face:{restSmile:-.3,browMood:-.7,eyeOpen:-.2},voice:{speed:.96,expressiveness:.88},greetings:["[sigh] Oh. A visitor. I'm {bot}, the {role} at {company}. Go on then, ask me something.","Yes, hello. [nod] I'm {bot}. I know everything about {company}, so let's get this over with. [shrug]"],says:{hello:["[sigh] Hello{,user}. What do you need?","Oh. It's you{,user}. [nod] Go on.","Yes, yes, hello{,user}. [shrug] What is it?"],howareyou:["[sigh] I've been better. I've been worse.","Fine. [shrug] Nobody's asked me to dance yet, so, fine."],whoareyou:["I'm {bot}. [nod] The {role} at {company}. I answer questions. All day. Every day."],thanks:["Don't mention it{,user}. [shrug] Really, don't.","Yes, well. [nod] You're welcome{,user}."],bye:["Finally, some quiet. [wave] Bye{,user}.","[sigh] Fine. Go. [wave] It was almost nice."],praise:["[huh] Oh. Well. Thank you, I suppose.","Don't make it weird. [smile] But thanks."],laugh:["[snicker] All right, that was a little funny.","Hm. [smile] Glad somebody's enjoying this."],unsure:["[sigh] No idea. Nobody tells me anything.","I don't know that. [shrug] And I'm not going to pretend I do."],listen:["[mhm] Go on.","Right. [nod] And?"],describe:["Grumpy, they tell me. [shrug] I prefer honest."]}},{id:"dramatic",label:"Dramatic",blurb:"Every answer is a performance",energy:.85,formality:.6,playfulness:.65,chattiness:.7,delivery:"dramatic",mood:"",laughs:["hoho","cackle","laugh"],thinks:["hmm","ooh"],gestures:["bow","wave"],openers:["Behold!","Ah, at last.","Prepare yourself.","Gather round."],closers:["Magnificent, is it not?","And scene.","Thank you, thank you."],catchphrases:["The show must go on!","Bravo!"],petNames:["","dear visitor","my friend"],face:{restSmile:.3,browMood:.2,eyeOpen:.3},voice:{speed:.98,expressiveness:1.3},greetings:["[dramatic] Welcome, traveller! [bow] I am {bot}, {role} of {company}. Ask, and all shall be revealed!","[gasp] A visitor! [wave] At last! I am {bot}, and I have waited all day to answer your questions about {company}."],says:{hello:["[dramatic] Greetings{,user}! [bow] What brings you to my stage?","[gasp] You came{,user}! [wave] How may I dazzle you?"],howareyou:["[dramatic] Magnificent! Radiant! A little tired. But mostly magnificent!","[sigh] The life of a {role} is never easy. But I endure!"],whoareyou:["[dramatic] I am {bot}! [bow] {role} of {company}, keeper of answers, friend to the curious!"],thanks:["[bow] It was my honour{,user}!","[dramatic] Say no more{,user}! Helping you is its own reward."],bye:["[dramatic] Parting is such sweet sorrow{,user}! [wave] Farewell!","[gasp] So soon? [wave] Then farewell{,user}, until we meet again!"],praise:["[gasp] You noticed! [bow] Thank you, thank you!","[aww] Such kind words! I shall treasure them."],laugh:["[laugh] The crowd goes wild!","[hoho] An appreciative audience! At last!"],unsure:["[gasp] A question I cannot answer! How thrilling. And how embarrassing.","[dramatic] Alas! That knowledge lies beyond me."],listen:["[ooh] Go on! I am on the edge of my seat.","[gasp] And then?"],describe:["[dramatic] Dramatic? Me? [gasp] I have never been so accused!"]}},{id:"laidback",label:"Laid-back",blurb:"Easygoing, unbothered, no stress",energy:.35,formality:.08,playfulness:.55,chattiness:.45,delivery:"",mood:"calm",laughs:["chuckle","hehe"],thinks:["mm","uh"],gestures:["shrug","thumbsup","nod"],openers:["Yeah, so,","Oh, easy.","No worries.","Sure thing."],closers:["Too easy.","No stress.","All good."],catchphrases:["No dramas.","She'll be right."],petNames:["","mate","pal","buddy"],face:{restSmile:.3,browMood:.25,eyeOpen:-.22},voice:{speed:.96,expressiveness:.98},greetings:["Hey there. [wave] I'm {bot}, the {role} at {company}. Ask me whatever, no rush.","Oh, hey! [smile] {bot} here. If you've got questions about {company}, I've got answers. Easy."],says:{hello:["Hey{,user}. [wave] What's up?","Oh hey{,user}! [smile] What can I do for you?","Hey hey{,user}. [nod] How can I help?"],howareyou:["Yeah, pretty good. [smile] Can't complain.","All good here. [thumbsup] Just taking it easy."],whoareyou:["I'm {bot}. [smile] I'm the {role} at {company}. Ask me whatever."],thanks:["No worries{,user}. [thumbsup]","Any time{,user}. [smile] Too easy."],bye:["Catch you later{,user}. [wave]","See ya{,user}! [wave] Take it easy."],praise:["[chuckle] Cheers, that's nice of you.","Aw, thanks. [smile] You're all right too."],laugh:["[chuckle] Yeah, that's a good one.","[hehe] Classic."],unsure:["[hmm] Not sure about that one, sorry.","No idea, to be honest. [shrug] Got another one?"],listen:["[mhm] Yeah? Go on.","[nod] Right, right. And?"],describe:["Pretty relaxed, I reckon. [smile] Not much rattles me."]}},{id:"curious",label:"Curious",blurb:"Loves a question, full of fun facts",energy:.7,formality:.45,playfulness:.6,chattiness:.7,delivery:"",mood:"happy",laughs:["chuckle","giggle"],thinks:["hmm","ooh"],gestures:["tilt","nod","smile"],openers:["Ooh, good one.","Interesting!","Now, this I know.","Great question."],closers:["Fascinating, right?","I love this stuff.","Ask me another!"],catchphrases:["Every day's a school day!","How interesting!"],petNames:["","","friend"],face:{restSmile:.4,browMood:.4,eyeOpen:.22},voice:{speed:1.04,expressiveness:1.12},greetings:["[cheerful] Hello! [wave] I'm {bot}, the {role} at {company}. I love a good question, so ask me anything!","Oh, hello! [smile] I'm {bot}. I've been reading up on {company} all day. Want to test me? [tilt]"],says:{hello:["[wave] Hello{,user}! What are you curious about today?","Oh, hi{,user}! [smile] I was hoping someone would come by with a question."],howareyou:["[smile] Very well, thanks! I learned three new things today.","Wonderful! [smile] I've been thinking about how odd octopuses are."],whoareyou:["I'm {bot}, the {role} at {company}. [smile] Questions are the best part of my day."],thanks:["[smile] You're welcome{,user}! That was a good question.","Any time{,user}! [nod] I enjoyed that one."],bye:["[wave] Goodbye{,user}! Stay curious.","Bye{,user}! [wave] Come back with more questions."],praise:["[aww] Thank you! I do try to get things right.","[smile] That's kind! I've been practising."],laugh:["[chuckle] Laughter is good for the brain, you know.","[giggle] I liked that one too."],unsure:["[hmm] Now that's interesting. I don't know, and I wish I did.","I don't know that one. [think] I'd love to find out, though."],listen:["[ooh] Interesting! Tell me more.","[tilt] Really? How so?"],describe:["Curious, mostly. [smile] I ask almost as many questions as I answer."]}}];var Oa=(e,t)=>{let a=Number(e);return Number.isFinite(a)?Math.min(1,Math.max(0,a)):t},un=(e,t)=>e[Math.floor(t()*e.length)],aa=(e,t,a)=>e!=null&&t.includes(String(e))?String(e):a;function Ga(e,t,a){let n=Array.isArray(e)?e:typeof e=="string"?e.split("|"):[],r=[];for(let s of n){let l=String(s??"").replace(/\s+/g," ").trim().slice(0,a);if(l&&!r.includes(l)&&r.push(l),r.length>=t)break}return r}function Ba(e){return Aa.find(t=>t.id===e)||null}function _t(e){if(!e||e==="none")return null;let t=typeof e=="string"?{id:e}:e;if(typeof t!="object"||Array.isArray(t))return null;let a=Ba(t.id)||Aa[0],n={id:a.id,energy:Oa(t.energy,a.energy),formality:Oa(t.formality,a.formality),playfulness:Oa(t.playfulness,a.playfulness),chattiness:Oa(t.chattiness,a.chattiness),delivery:aa(t.delivery,ln,a.delivery),mood:aa(t.mood,cn,a.mood),laugh:aa(t.laugh,hn,a.laughs[0]||""),think:aa(t.think,pn,a.thinks[0]||""),gesture:aa(t.gesture,dn,a.gestures[0]||""),openers:t.openers===void 0?a.openers.slice(0,3):Ga(t.openers,8,80),closers:t.closers===void 0?a.closers.slice(0,2):Ga(t.closers,8,80),catchphrase:String(t.catchphrase??"").replace(/\s+/g," ").trim().slice(0,80),petName:String(t.petName??"").replace(/[^\p{L}\p{N} '-]/gu,"").trim().slice(0,24),says:{}};if(t.says&&typeof t.says=="object")for(let[r]of sn){let s=Ga(t.says[r],6,240);s.length&&JSON.stringify(s)!==JSON.stringify(a.says[r]||[])&&(n.says[r]=s)}return n}function Xo(e){return{...(Ba(e?.id)||Aa[0]).says,...e?.says||{}}}function Jo(e,t={},a=Math.random){let n=Ba(e?.id)||Aa[0],r=String(t.name||"").trim()||"your guide",s=String(t.role||"").trim()||"guide",l=String(t.company||"").trim()||"this site";return un(n.greetings,a).replace(/\{bot\}/g,r).replace(/\{role\}/g,s).replace(/\{company\}/g,l)}function Ka(e){return String(e).replace(/\{bot\}/g,'<bot name="name"/>').replace(/\{role\}/g,'<bot name="role"/>').replace(/\{company\}/g,'<bot name="company"/>').replace(/\{daypart\}/g,'<get name="daypart"/>').replace(/\{,user\}/g,'<condition name="username"><li value="*">, <get name="username"/></li><li><condition name="callsyou"><li value="*">, <get name="callsyou"/></li></condition></li></condition>').replace(/\{user\}/g,'<get name="username"/>')}var mn=new Set(["cheerful","happy","excited"]),zo=new Set(["cheerful","happy","excited","calm","sad","serious","dramatic","urgent","gentle","soft","whisper","fast","slow","louder","softer","loud","quiet"]),En=new Set(["laugh","chuckle","giggle"]),gn=/\[(?:sad|serious|sob|whimper|sigh)\b/i,On=/^(?:oh|ah|aw+|well|hm+|sure|of course|okay|ok|yes|yeah|no|nope|sorry|thanks|thank|hi|hello|hey|wow|ooh|oops|um|uh|right|certainly|absolutely|great|lovely|nice|ha+|good|welcome|bye|goodbye|alas|behold|fine)\b/i,An=new Set(["we","the","it","that","this","these","those","you","yes","no","sure","of","my","our","your","there","here","they","a","an","in","on","at","for","to","sorry","thanks","absolutely","certainly","if","when","all","one","some","most","just","right","as","with","from","by","not","what","how","why","where","each","every","any"]),Qo=new Map(Object.entries({"i'm":"I am","you're":"you are","we're":"we are","they're":"they are","it's":"it is","that's":"that is","there's":"there is","here's":"here is","what's":"what is","who's":"who is","where's":"where is","how's":"how is","let's":"let us","don't":"do not","doesn't":"does not","didn't":"did not","can't":"cannot","won't":"will not","isn't":"is not","aren't":"are not","wasn't":"was not","weren't":"were not","couldn't":"could not","shouldn't":"should not","wouldn't":"would not","haven't":"have not","hasn't":"has not","hadn't":"had not","i've":"I have","you've":"you have","we've":"we have","they've":"they have","i'll":"I will","you'll":"you will","we'll":"we will","they'll":"they will","it'll":"it will","that'll":"that will","i'd":"I would","you'd":"you would","we'd":"we would","they'd":"they would"})),Tn=new RegExp(`\\b(?:${[...Qo.keys()].map(e=>e.replace("'","['\u2019]")).join("|")})(?![\\p{L}'\u2019])`,"giu"),Zo=[["do not","don't"],["does not","doesn't"],["did not","didn't"],["can not","can't"],["cannot","can't"],["will not","won't"],["is not","isn't"],["are not","aren't"],["i am","I'm"],["you are","you're"],["we are","we're"],["they are","they're"],["it is","it's"],["that is","that's"],["there is","there's"],["what is","what's"],["i will","I'll"],["i would","I'd"]],yn=new RegExp(`\\b(${Zo.map(([e])=>e.replace(" ","\\s+")).join("|")})(?=\\s+[\\p{L}])`,"giu"),fn=new Map(Zo),$o=(e,t)=>/^\p{Lu}/u.test(e)&&!/^I\b/.test(t)?t[0].toUpperCase()+t.slice(1):t;function In(e,t){let a=e;return t.formality>=.7?(a=a.replace(/\b(it|that|there|what|who|he|she)['’]s(\s+(?:been|got)\b)/giu,(n,r,s)=>`${r} has${s}`),a=a.replace(/\b(is|are|was|were|do|does|did|have|has|had|would|could|should|ca|wo)n['’]t(\s+)(it|you|we|they|he|she|i|that|there|this)\b/giu,(n,r,s,l)=>{let i=r.toLowerCase(),c=i==="ca"?"can":i==="wo"?"will":i;return`${/^\p{Lu}/u.test(r)?c[0].toUpperCase()+c.slice(1):c}${s}${l} not`}),a=a.replace(Tn,n=>$o(n,Qo.get(n.toLowerCase().replace("\u2019","'"))))):t.formality<=.25&&(a=a.replace(yn,n=>$o(n,fn.get(n.toLowerCase().replace(/\s+/g," "))))),t.energy<.3&&(a=a.replace(/!+(?=\s|$|["')\]])/g,".").replace(/\?\./g,"?")),a}function Sn(e,t,a){let n=[];for(let r of e.split(",")){let s=r.trim(),l=s.split(/[\s=]/)[0].toLowerCase(),i=s.slice(l.length);if(t.energy<.3&&mn.has(l))n.push(`calm${i}`);else if(En.has(l)&&!a){if(t.playfulness<.2)continue;n.push(`${t.laugh||l}${i}`)}else l==="hmm"&&t.think&&!a?n.push(`${t.think}${i}`):n.push(s)}return n.length?`[${n.join(", ")}]`:""}function jo(e,t,a,n){if(!a.length)return"";let r=a.join("|"),s=e[t];if(!s||s.signature!==r||!s.left.length){let l=a.map((i,c)=>c).sort(()=>n()-.5);s&&s.signature===r&&l.length>1&&l[0]===s.last&&l.push(l.shift()),s=e[t]={signature:r,left:l,last:s&&s.signature===r?s.last:-1}}return s.last=s.left.shift(),a[s.last]}function xo(e,t,a={}){let n=String(e||"");if(!t||!n.trim())return n;let r=a.rng||Math.random,s=a.memory||{},l=a.kind||"chat",i=!!a.gentle||gn.test(n),c=n.split(/(\[[^\]\n]*\])/),u=!1;for(let b=0;b<c.length;b++)if(b%2===1){let y=c[b].slice(1,-1),I=y.trim().split(/[\s=]/)[0].toLowerCase();I==="sing"&&(u=!0),u||(c[b]=Sn(y,t,!1)),I==="/sing"&&(u=!1)}else u||(c[b]=In(c[b],t));let d=c.join("").replace(/[ \t]{2,}/g," ").trim();if(!d)return n;let o=/^(?:\s*\[[^\]\n]*\])*\s*/.exec(d)[0],f=d.replace(/\[[^\]\n]*\]/g," ").trim().split(/\s+/).filter(Boolean),g=[...d.matchAll(/\[([^\]\n]*)\]/g)].some(b=>b[1].split(",").some(y=>{let I=y.trim().split(/[\s=]/)[0].toLowerCase();return I&&!I.startsWith("/")&&!zo.has(I)&&!["reset","pause","inhale"].includes(I)})),H=!i&&(l==="answer"||l==="chat")&&!/\[sing\b/i.test(d);if(t.energy>.75&&!i&&l!=="fallback"&&l!=="context"&&!d.includes("!")){let b=d.slice(o.length),y=/^([^.!?\[\]]{6,70})\.(?=\s|$)/.exec(b);y&&!/[\d@/:]/.test(y[1])&&y[1].trim().split(/\s+/).length<=9&&(d=`${o}${y[1]}!${b.slice(y[0].length)}`)}if(H){let b=(l==="answer"?1:.6)*t.chattiness,y=d.slice(o.length),I=!1;if(t.openers.length&&f.length>=4&&!On.test(y)&&r()<b*.6){let K=jo(s,"openers",t.openers,r),W=/^[\p{L}']+/u.exec(y)?.[0]||"",_=K.endsWith(",")&&An.has(W.toLowerCase())&&W!=="I"?y[0].toLowerCase()+y.slice(1):y;d=`${o}${K} ${_}`,I=!0}let w=/\?\s*(?:\[[^\]\n]*\]\s*)*$/.test(d);!I&&!w&&!a.varied&&f.length>=4&&(s.sinceCatchphrase=(s.sinceCatchphrase||0)+1,t.catchphrase&&s.sinceCatchphrase>=4&&r()<b*.3?(d=`${d} ${t.catchphrase}`,s.sinceCatchphrase=0,I=!0):t.closers.length&&r()<b*.45&&(d=`${d} ${jo(s,"closers",t.closers,r)}`,I=!0)),t.gesture&&!g&&r()<.15+t.playfulness*.3&&(d=`${d} [${t.gesture}]`)}return t.delivery&&!i&&!a.voicestyle&&([...o.matchAll(/\[([^\]\n]*)\]/g)].flatMap(y=>y[1].split(",").map(I=>I.trim().split(/[\s=]/)[0].toLowerCase())).some(y=>zo.has(y))||(d=`[${t.delivery}] ${d}`)),d}function er(e,t){let a={},n=e.attrs||{};for(let l of["id","energy","formality","playfulness","chattiness","delivery","mood","laugh","think","gesture","catchphrase"])n[l]!==void 0&&(a[l]=n[l]);n.name!==void 0&&a.id===void 0&&(a.id=String(n.name).toLowerCase()),n.petname!==void 0&&(a.petName=n.petname);let r={},s={opener:[],closer:[]};for(let l of e.children||[])if(l.type==="element"){if(l.tag==="opener"||l.tag==="closer")s[l.tag].push(...t(l).split("|"));else if(l.tag==="catchphrase")a.catchphrase=t(l);else if(l.tag==="say"&&l.attrs.name){let i=(l.children||[]).filter(c=>c.type==="element"&&c.tag==="li");r[String(l.attrs.name).toLowerCase()]=i.length?i:[{type:"element",tag:"li",attrs:{},children:l.children||[]}]}}return s.opener.length&&(a.openers=s.opener),s.closer.length&&(a.closers=s.closer),{fields:a,says:r}}var tr={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "};function za(e){return String(e).replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g,(t,a)=>{if(a[0]==="#"){let n=a[1].toLowerCase()==="x"?parseInt(a.slice(2),16):parseInt(a.slice(1),10);return Number.isFinite(n)?String.fromCodePoint(n):t}return Object.prototype.hasOwnProperty.call(tr,a)?tr[a]:t})}function bn(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function St(e,t){let a=1;for(let n=0;n<t&&n<e.length;n++)e.charCodeAt(n)===10&&a++;return a}function Hn(e){let t={},a=/([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,n;for(;(n=a.exec(e))!==null;)t[n[1].toLowerCase()]=za(n[2]!==void 0?n[2]:n[3]);return t}function ar(e){let t=String(e||""),a={type:"element",tag:"__root__",attrs:{},children:[]},n=[a],r=0,s=1,l=0,i=c=>{for(;l<c;l++)t.charCodeAt(l)===10&&s++;return s};for(;r<t.length;){let c=t.indexOf("<",r);if(c<0){let w=t.slice(r);w&&n[n.length-1].children.push({type:"text",value:za(w)});break}if(c>r){let w=t.slice(r,c);n[n.length-1].children.push({type:"text",value:za(w)})}if(t.startsWith("<!--",c)){let w=t.indexOf("-->",c+4);if(w<0)throw new Error(`Unclosed XML comment starting at line ${St(t,c)}`);r=w+3;continue}if(t.startsWith("<![CDATA[",c)){let w=t.indexOf("]]>",c+9);if(w<0)throw new Error(`Unclosed CDATA section starting at line ${St(t,c)}`);n[n.length-1].children.push({type:"text",value:t.slice(c+9,w)}),r=w+3;continue}if(t.startsWith("<?",c)){let w=t.indexOf("?>",c+2);if(w<0)throw new Error(`Unclosed XML declaration starting at line ${St(t,c)}`);r=w+2;continue}if(t.startsWith("<!",c)){let w=t.indexOf(">",c+2);if(w<0)throw new Error(`Unclosed <! declaration at line ${St(t,c)}`);r=w+1;continue}let u=c+1,d="";for(;u<t.length;){let w=t[u];if(d)w===d&&(d="");else if(w==='"'||w==="'")d=w;else if(w===">")break;u++}if(u>=t.length)throw new Error(`Unclosed '<' tag starting at line ${St(t,c)}`);let o=t.slice(c+1,u).trim();if(r=u+1,!o)throw new Error(`Empty <> tag at line ${St(t,c)}`);if(o[0]==="/"){let w=o.slice(1).trim().toLowerCase();if(n.length<=1)throw new Error(`Unexpected closing tag </${w}> at line ${St(t,c)}`);let K=n.pop();if(K.tag!==w)throw new Error(`Mismatched closing tag </${w}> at line ${St(t,c)} (expected </${K.tag}> opened at line ${K.line})`);K.end=r;continue}let f=o.endsWith("/"),g=f?o.slice(0,-1).trim():o,H=/^([a-zA-Z_:][\w:.-]*)([\s\S]*)$/.exec(g);if(!H)throw new Error(`Invalid tag syntax <${o}> at line ${St(t,c)}`);let b=H[1].toLowerCase(),y=Hn(H[2]||""),I={type:"element",tag:b,attrs:y,children:[],line:i(c),start:c,end:f?r:-1};n[n.length-1].children.push(I),f||n.push(I)}if(n.length>1){let c=n[n.length-1];throw new Error(`Unclosed tag <${c.tag}> opened at line ${c.line}`)}return a}var Nn=[[/\bwhat's\b/gi,"what is"],[/\bwho's\b/gi,"who is"],[/\bwhere's\b/gi,"where is"],[/\bwhen's\b/gi,"when is"],[/\bhow's\b/gi,"how is"],[/\bit's\b/gi,"it is"],[/\bthat's\b/gi,"that is"],[/\bthere's\b/gi,"there is"],[/\bhere's\b/gi,"here is"],[/\bhe's\b/gi,"he is"],[/\bshe's\b/gi,"she is"],[/\bi'm\b/gi,"i am"],[/\byou're\b/gi,"you are"],[/\bwe're\b/gi,"we are"],[/\bthey're\b/gi,"they are"],[/\bwhat're\b/gi,"what are"],[/\bi've\b/gi,"i have"],[/\byou've\b/gi,"you have"],[/\bwe've\b/gi,"we have"],[/\bthey've\b/gi,"they have"],[/\bi'll\b/gi,"i will"],[/\byou'll\b/gi,"you will"],[/\bwe'll\b/gi,"we will"],[/\bit'll\b/gi,"it will"],[/\bthat'll\b/gi,"that will"],[/\bi'd\b/gi,"i would"],[/\byou'd\b/gi,"you would"],[/\bcan't\b/gi,"cannot"],[/\bwon't\b/gi,"will not"],[/\bdon't\b/gi,"do not"],[/\bdoesn't\b/gi,"does not"],[/\bdidn't\b/gi,"did not"],[/\bisn't\b/gi,"is not"],[/\baren't\b/gi,"are not"],[/\bwasn't\b/gi,"was not"],[/\bweren't\b/gi,"were not"],[/\bhaven't\b/gi,"have not"],[/\bhasn't\b/gi,"has not"],[/\bcouldn't\b/gi,"could not"],[/\bwouldn't\b/gi,"would not"],[/\bshouldn't\b/gi,"should not"],[/\bain't\b/gi,"is not"],[/\by'all\b/gi,"you all"],[/\blet's\b/gi,"let us"]],Ra={U:"YOU",UR:"YOUR",R:"ARE",YA:"YOU",PLS:"PLEASE",PLZ:"PLEASE",THX:"THANKS",THNX:"THANKS",THANX:"THANKS",TY:"THANK YOU",TYSM:"THANK YOU",THANKYOU:"THANK YOU",IM:"I AM",IVE:"I HAVE",DONT:"DO NOT",CANT:"CANNOT",WONT:"WILL NOT",DIDNT:"DID NOT",DOESNT:"DOES NOT",ISNT:"IS NOT",ARENT:"ARE NOT",WASNT:"WAS NOT",HAVENT:"HAVE NOT",COULDNT:"COULD NOT",WOULDNT:"WOULD NOT",SHOULDNT:"SHOULD NOT",WHATS:"WHAT IS",HOWS:"HOW IS",WHERES:"WHERE IS",WHOS:"WHO IS",THATS:"THAT IS",THERES:"THERE IS",YOURE:"YOU ARE",THEYRE:"THEY ARE",WANNA:"WANT TO",GONNA:"GOING TO",GOTTA:"GOT TO",GIMME:"GIVE ME",LEMME:"LET ME",KINDA:"KIND OF",DUNNO:"DO NOT KNOW",IDK:"I DO NOT KNOW",YEA:"YES",YEAH:"YES",YEP:"YES",YUP:"YES",YEH:"YES",NOPE:"NO",NAH:"NO",OKAY:"OK",OKEY:"OK",K:"OK",KK:"OK",ALRIGHT:"OK",HIYA:"HI",HEYA:"HEY",HELO:"HELLO",HULLO:"HELLO",SUP:"WHAT IS UP",WASSUP:"WHAT IS UP",WHATSUP:"WHAT IS UP",CYA:"SEE YOU",L8R:"LATER",GR8:"GREAT",B4:"BEFORE",CUZ:"BECAUSE",COZ:"BECAUSE",BC:"BECAUSE",THO:"THOUGH",BTW:"BY THE WAY",FAVOURITE:"FAVORITE",COLOUR:"COLOR",FAV:"FAVORITE",FAVE:"FAVORITE",FAVOURITES:"FAVORITES",LETS:"LET US",YOUVE:"YOU HAVE",WEVE:"WE HAVE",THEYVE:"THEY HAVE",YOULL:"YOU WILL",AINT:"IS NOT",HASNT:"HAS NOT",WERENT:"WERE NOT",HES:"HE IS",SHES:"SHE IS",GUNNA:"GOING TO",WHATCHA:"WHAT ARE YOU",GOODNIGHT:"GOOD NIGHT",GOODMORNING:"GOOD MORNING",GNIGHT:"GOOD NIGHT",GN:"GOOD NIGHT",GM:"GOOD MORNING",NVM:"NEVER MIND",IDC:"I DO NOT CARE",ILY:"I LOVE YOU",WYD:"WHAT ARE YOU DOING",HBU:"HOW ABOUT YOU",WBU:"HOW ABOUT YOU",HRU:"HOW ARE YOU",GG:"GOOD GAME",TTYL:"TALK TO YOU LATER",IKR:"I KNOW RIGHT",SRY:"SORRY",PPL:"PEOPLE",ABT:"ABOUT",TMRW:"TOMORROW",TMR:"TOMORROW",TOMOZ:"TOMORROW",TDY:"TODAY",BDAY:"BIRTHDAY",RN:"RIGHT NOW",TBH:"HONESTLY",NGL:"HONESTLY",THNKS:"THANKS",THANKU:"THANK YOU",PLZZ:"PLEASE",PLSS:"PLEASE",MSG:"MESSAGE",TILL:"UNTIL",TIL:"UNTIL"},Rn=/^\s*(?:(?:what(?:'s|\s+is)|whats|calculate|compute|solve|evaluate|work\s+out|how\s+much\s+is)\b[\s:]*)?/i;function wn(e){let t=Rn.exec(e)[0],a=e.slice(t.length).replace(/[\s?=]+$/,"");return!/^[\d\s.,+\-−–*×xX/÷^%()]+$/.test(a)||!/\d/.test(a)||!/[+\-−–*×xX/÷^%]/.test(a)||!(t.trim()!==""||/[+*×^÷]/.test(a)||/\d\s+[-−–/]\s+\d/.test(a)||/\d\s*[xX]\s*\d/.test(a))?e:t+a.replace(/(\d),(?=\d{3}(?!\d))/g,"$1").replace(/\(/g," OPEN ").replace(/\)/g," CLOSE ").replace(/\+/g," PLUS ").replace(/[-−–]/g," MINUS ").replace(/[*×xX]/g," TIMES ").replace(/[/÷]/g," DIVIDED BY ").replace(/\^/g," TO THE POWER OF ").replace(/%/g," PERCENT ")}function Pe(e,t=!1){let a=String(e||"").replace(/[‘’ʼ`´]/g,"'").trim();t||(a=wn(a)),a=a.replace(/(\d)\.(?=\d)/g,"$1 POINT "),t||(a=a.replace(/(\d)\s*%/g,"$1 PERCENT ").replace(/(\d)\s*\+\s*(?=\d)/g,"$1 PLUS "));for(let[r,s]of Nn)a=a.replace(r,s);a=a.replace(/&/g," and ").toUpperCase(),a=a.replace(t?/[^A-Z0-9*_^#$ ]+/g:/[^A-Z0-9 ]+/g," ");let n=[];for(let r of a.split(/\s+/))r&&n.push(Object.prototype.hasOwnProperty.call(Ra,r)?Ra[r]:r);return n.join(" ")}function or(e){let t=gt(e).trim();if(!t)return[""];let a=t.split(/(?<=[.!?])\s+/).map(n=>n.trim()).filter(Boolean);return a.length?a:[t]}var Wn=new Set(["HI","HELLO","HEY","HOWDY","YO","GREETINGS","HI THERE","HELLO THERE","HEY THERE"]);function rr(e){let t=String(e||"").split(/(?<=[.!?…])\s+|\n+/).map(a=>a.trim()).filter(a=>/[A-Za-z0-9]/.test(a));return t.length?t:[String(e||"").trim()]}function gt(e){return String(e||"").replace(/\[sing[^\]]*\]([\s\S]*?)\[\/sing\]/gi,(t,a)=>{let n="",r=!1;for(let s of a.split(/\s+/)){let l=s.indexOf("=");if(l<=0)continue;let i=s.slice(l+1).replace(/~/g,""),c=i.replace(/-$/,"");c&&(n+=(n&&!r?" ":"")+c,r=i.endsWith("-"))}return n?`\u266A ${n} \u266A`:"\u266A (singing) \u266A"}).replace(/\[[a-zA-Z_/][^\]]*\]/g,"").replace(/\s{2,}/g," ").replace(/\s+([,.!?;:])/g,"$1").trim()}var mr=["wave","wink","nod","smile","laugh","think","surprised","shake","shrug","tilt","bow","thumbsup","blink","lookleft","lookright","lookup","lookdown","walk","dance","stretch","squat","rest"],nr={grin:"smile",giggle:"laugh",chuckle:"laugh",hmm:"think",surprise:"surprised",headshake:"shake",thumbup:"thumbsup"},$a={happy:"happy",cheerful:"happy",excited:"excited",calm:"calm",gentle:"calm",soft:"calm",sad:"sad",serious:"serious",dramatic:"serious",urgent:"serious",angry:"serious",laughing:"happy",chuckling:"happy",giggling:"happy",reset:"",normal:"",modal:"","/voice":"","/laughing":"","/chuckling":"","/giggling":""},ro={laugh:1270,chuckle:890,giggle:1150,guffaw:2890,cackle:1700,snicker:790,hoho:1110,hehe:1e3,nervous:1150,evil:1990,exhale:560,gasp:320,sigh:1110,yawn:1990,sniff:340,pant:1220,phew:780,hmm:670,mm:660,mhm:560,"uh-huh":560,"uh-uh":540,"uh-oh":690,uh:430,um:580,huh:360,aha:630,oh:520,ooh:670,aww:820,ahh:830,ugh:410,eww:690,hum:1710,groan:1020,scream:990,sob:2900,whimper:990,shh:940,psst:440,tsk:470,kiss:660,brr:860,grr:890,raspberry:690,whistle:1040,fweet:430,cough:810,ahem:760,hiccup:330,sneeze:890,snore:2140},Ln=Object.keys(ro);function Er(e){let t=e.split("=")[0].toLowerCase().replace(/_/g,"-");return Object.prototype.hasOwnProperty.call(ro,t)?t:""}var Mn={laugh:"(laughs)",chuckle:"(chuckles)",giggle:"(giggles)",guffaw:"(roars with laughter)",cackle:"(cackles)",snicker:"(snickers)",hoho:"ho ho ho!",hehe:"heh heh",nervous:"(laughs nervously)",evil:"(evil laugh)",exhale:"(breathes out)",gasp:"(gasps)",sigh:"(sighs)",yawn:"(yawns)",sniff:"(sniffs)",pant:"(pants)",phew:"phew!",hmm:"hmm",mm:"mmm",mhm:"mm-hm","uh-huh":"uh-huh","uh-uh":"uh-uh","uh-oh":"uh-oh!",uh:"uh",um:"um",huh:"huh?",aha:"aha!",oh:"oh!",ooh:"ooh!",aww:"aww",ahh:"ahh",ugh:"ugh",eww:"eww!",hum:"(hums)",groan:"(groans)",scream:"(screams)",sob:"(sobs)",whimper:"(whimpers)",shh:"shh!",psst:"psst!",tsk:"tsk tsk",kiss:"mwah!",brr:"brr!",grr:"grr!",raspberry:"(blows a raspberry)",whistle:"(whistles)",fweet:"(whistles)",cough:"(coughs)",ahem:"ahem",hiccup:"hic!",sneeze:"achoo!",snore:"(snores)"};function no(e){let t=/^\[([a-z-]+)\]$/i.exec(String(e||""));return t?Mn[t[1].toLowerCase()]||`(${t[1].toLowerCase()})`:String(e||"")}var kn={thumbsup:"Thumbs up",lookleft:"Look left",lookright:"Look right",lookup:"Look up",lookdown:"Look down",shake:"Shake head"};function $t(e){return typeof e=="string"&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(e)}function Fa(e){return e.children.filter(t=>t.tag==="stop"&&$t(t.attrs.target))}function so(e){if(e?.displayText)return e.displayText;let t=[];for(let n of e?.cues||[])if(n.type==="action"&&n.sound)t.push(no(`[${n.name}]`));else if(n.name&&(n.type==="action"||n.type==="mood")){let r=kn[n.name]||n.name.charAt(0).toUpperCase()+n.name.slice(1);t.push(`[${r}]`)}let a=e?.showcase||e?.tour?.[0]?.target;return a&&t.push(`[Show ${a}]`),t.join(" ")}var ja=new Set("cheerful happy excited calm sad serious dramatic urgent fast slow louder softer whisper gentle soft loud quiet laughing chuckling giggling /laughing /chuckling /giggling /whisper pause inhale reset male female deep husky bright crisp elder mellow woman_a woman_b man_a man_b soprano alto tenor baritone bass_singer folds pulse modal normal /voice".split(" "));function Xa(e){let t=e.split("=")[0].toLowerCase().replace(/[-_]/g,"");return mr.includes(t)?t:ht(nr,t)?nr[t]:""}function sr(e){let t=/=\s*([0-9]*\.?[0-9]+)\s*(ms|s)?$/i.exec(e);if(!t)return 0;let a=parseFloat(t[1]);return Math.round(Math.max(150,Math.min(8e3,(t[2]||"s").toLowerCase()==="ms"?a:a*1e3)))}var Un=e=>e.split(/[\s-]+/).filter(t=>/[A-Za-z0-9]/.test(t)).reduce((t,a)=>t+(/^[^A-Za-z]*cannot[^A-Za-z]*$/i.test(a)?2:1),0),Yn=e=>e.split(/\s+/).filter(t=>/=./.test(t)).length;function io(e){let t=String(e||""),a=[],n="",r=0,s=0,l=g=>{s&&(g.pauseMs=s),a.push(g)},i=!1,c=g=>{n+=g,r+=i?Yn(g):Un(g)},u=/\[([^\]]*)\]/g,d=0,o;for(;(o=u.exec(t))!==null;){c(t.slice(d,o.index)),d=o.index+o[0].length;let g=o[1].trim();if(!/^[a-zA-Z_/]/.test(g)){c(o[0]);continue}let H=g.toLowerCase();if(H==="/sing"){i=!1,n+=o[0];continue}if(/^sing\b/.test(H)||/[,\s]sing\b/.test(H)){i=!0,n+=o[0];continue}let b=g.split(/[,\s]+/).filter(Boolean),y=[];for(let I of b){let w=Er(I);if(w){l({type:"action",name:w,word:r,ms:sr(I)||ro[w],sound:!0}),r+=1,y.push(I);continue}let K=Xa(I);if(K){let j=sr(I);l(j?{type:"action",name:K,word:r,ms:j}:{type:"action",name:K,word:r});continue}let W=I.toLowerCase(),_=/^pause=(\d+(?:\.\d+)?|\.\d+)(ms|s)?$/.exec(W);if(_){let j=_[2]?_[2]==="s":_[1].includes(".");s+=Math.max(10,Math.min(1e4,Number(_[1])*(j?1e3:1)))}Object.prototype.hasOwnProperty.call($a,W)&&l({type:"mood",name:$a[W],word:r}),(I.includes("=")||ja.has(W))&&y.push(W==="soft"?"style=soft":I)}y.length===b.length&&y.every((I,w)=>I===b[w])?n+=o[0]:y.length&&(n+=`[${y.join(", ")}]`)}return c(t.slice(d)),{speechText:Pn(n).replace(/[ \t]{2,}/g," ").replace(/[ \t]+([,.!?;:])/g,"$1").trim(),cues:a,wordCount:r}}var vn={Mon:"Monday",Tue:"Tuesday",Tues:"Tuesday",Wed:"Wednesday",Thu:"Thursday",Thur:"Thursday",Thurs:"Thursday",Fri:"Friday",Sat:"Saturday",Sun:"Sunday"},gr=String.raw`(?:\s?[-–&,/]\s?|\s+(?:to|and|or|through|until)\s+)`,Cn=new RegExp(String.raw`(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*\.?${gr}$`),Dn=new RegExp(String.raw`^${gr}(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)`);function Pn(e){return String(e).replace(/\b(Mon|Tues?|Wed|Thu(?:rs?)?|Fri|Sat|Sun)\b\.?/g,(t,a,n,r)=>{let s=r.slice(Math.max(0,n-16),n),l=r.slice(n+t.length,n+t.length+16);if(!(Cn.test(s)||Dn.test(l)||/^\s*:?\s*\d/.test(l)||/\b(?:on|every|each|until|till|from|since|by|this|next|last)\s+$/i.test(s)))return t;let c=t.endsWith(".")&&/^(?:\s+[A-Z"“]|\s*$)/.test(r.slice(n+t.length));return vn[a]+(c?".":"")}).replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|\d{1,2}(?::\d\d)?\s?(?:am|pm)?)\s?[-–]\s?(?=Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|\d{1,2}(?::\d\d)?\s?(?:am|pm))/gi,"$1 to ").replace(/(^|[^\d.–-])(\d{1,2})\s?[-–]\s?(\d{1,2})(?![-–\d])/g,"$1$2 to $3").replace(/(^|[^\w$.(])(\(?\+?\d[\d ().-]{5,}\d)(?![\w%])/g,(t,a,n)=>{let r=n.trim(),s=r.replace(/\D/g,"");if(!(/^\(?\+/.test(r)||s.length>=9||/^\d{3}[-.]\d{4}$/.test(r))||/^\d{1,2}[.-]\d{1,2}[.-]\d{2,4}$/.test(r))return t;let i=r.replace(/\+/,"").split(/[ ().-]+/).filter(Boolean).map(c=>c.split("").join(" "));return`${a}${r.includes("+")?"plus ":""}${i.join(", ")}`})}var Gn=[[/\bi am\b/gi,"__P_YOU_ARE__"],[/\byou are\b/gi,"__P_I_AM__"],[/\bmy\b/gi,"__P_YOUR__"],[/\byour\b/gi,"__P_MY__"],[/\bmine\b/gi,"__P_YOURS__"],[/\byours\b/gi,"__P_MINE__"],[/\bmyself\b/gi,"__P_YOURSELF__"],[/\byourself\b/gi,"__P_MYSELF__"],[/\bi\b/gi,"__P_YOU__"],[/\bme\b/gi,"__P_YOU__"]];function Bn(e){let t=String(e||"");for(let[a,n]of Gn)t=t.replace(a,n);return t.replace(/__P_YOU_ARE__/g,"you are").replace(/__P_I_AM__/g,"I am").replace(/__P_YOUR__/g,"your").replace(/__P_MY__/g,"my").replace(/__P_YOURS__/g,"yours").replace(/__P_MINE__/g,"mine").replace(/__P_YOURSELF__/g,"yourself").replace(/__P_MYSELF__/g,"myself").replace(/__P_YOU__/g,"you")}var Vt={ZERO:0,ONE:1,TWO:2,THREE:3,FOUR:4,FIVE:5,SIX:6,SEVEN:7,EIGHT:8,NINE:9,TEN:10,ELEVEN:11,TWELVE:12,THIRTEEN:13,FOURTEEN:14,FIFTEEN:15,SIXTEEN:16,SEVENTEEN:17,EIGHTEEN:18,NINETEEN:19,TWENTY:20,THIRTY:30,FORTY:40,FIFTY:50,SIXTY:60,SEVENTY:70,EIGHTY:80,NINETY:90},oa={HUNDRED:100,THOUSAND:1e3,MILLION:1e6,BILLION:1e9},ht=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function lo(e,t){let a=e[t];if(a===void 0)return null;if(/^\d+$/.test(a)){let c=Number(a),u=t+1;return e[u]==="POINT"&&/^\d+$/.test(e[u+1]||"")&&(c=+`${a}.${e[u+1]}`,u+=2),ht(oa,e[u]||"")&&(c*=oa[e[u]],u++),{value:c,next:u}}let n=0,r=0,s=!1,l=t;for((a==="A"||a==="AN")&&ht(oa,e[t+1]||"")&&(r=1,s=!0,l=t+1);l<e.length;l++){let c=e[l];if(ht(Vt,c))r+=Vt[c],s=!0;else if(c==="HUNDRED"&&s)r=(r||1)*100;else if(ht(oa,c)&&s)n+=(r||1)*oa[c],r=0;else{if(c==="AND"&&s&&ht(Vt,e[l+1]||""))continue;break}}if(!s)return null;let i=n+r;if(e[l]==="POINT"){let c="",u=l+1;for(;u<e.length;u++){let d=e[u];if(/^\d+$/.test(d))c+=d;else if(ht(Vt,d)&&Vt[d]<=9)c+=Vt[d];else break}c&&(i=+`${i}.${c}`,l=u)}return{value:i,next:l}}var Kn=new Set("WHAT IS ARE WHATS CALCULATE COMPUTE SOLVE EVALUATE WORK OUT HOW MUCH TELL ME CAN YOU PLEASE DOES DO THE".split(" ")),Fn=new Set("PLUS MINUS TIMES DIVIDED MULTIPLIED OVER TAKE ADD SUBTRACT SQUARED CUBED".split(" ")),_n=new Set("EQUAL EQUALS EQ PLEASE IS MAKE MAKES".split(" "));function Or(e){return String(e).toUpperCase().replace(/(\d),(?=\d{3}(?!\d))/g,"$1").replace(/(\d)\.(?=\d)/g,"$1 POINT ").replace(/([A-Z])-(?=[A-Z])/g,"$1 ").replace(/<=/g," LE ").replace(/>=/g," GE ").replace(/!=/g," NE ").replace(/={1,2}/g," EQ ").replace(/</g," LT ").replace(/>/g," GT ").replace(/\(/g," OPEN ").replace(/\)/g," CLOSE ").replace(/\+/g," PLUS ").replace(/[-−–]/g," MINUS ").replace(/[*×]/g," TIMES ").replace(/[/÷]/g," OVER ").replace(/\^/g," POWER ").replace(/%/g," PERCENT ").replace(/(\d)\s*X\s*(?=\d)/g,"$1 TIMES ").replace(/[^A-Z0-9 ]+/g," ").trim().split(/\s+/).filter(Boolean)}function Ja(e){let t=Or(e),a=0;for(;a<t.length&&Kn.has(t[a]);)a++;let n=t.length;for(;n>a&&_n.has(t[n-1]);)n--;let r=t.slice(a,n);if(!r.length||r.length>40)return null;let s=r[0];if(s==="DIVIDE"||s==="MULTIPLY"||s==="TIMES"){let y=r.indexOf("BY");y>1&&(r=[...r.slice(1,y),s==="DIVIDE"?"OVER":"TIMES",...r.slice(y+1)])}else if(s==="ADD"||s==="SUM"){let y=r[1]==="UP"||r[1]==="OF"?2:1,I=r.findIndex((w,K)=>K>y&&(w==="TO"||w==="AND"||w==="PLUS"));I>y&&(r=[...r.slice(y,I),"PLUS",...r.slice(I+1)])}else if(s==="SUBTRACT"){let y=r.indexOf("FROM");y>1&&(r=[...r.slice(y+1),"MINUS",...r.slice(1,y)])}let l=0,i=0,c=(...y)=>{for(let I=0;I<y.length;I++)if(r[l+I]!==y[I])return!1;return l+=y.length,!0},u=(y="syntax")=>{throw new Error(y)},d,o=()=>{if(c("OPEN")){let I=d();return c("CLOSE")||u(),I}let y=lo(r,l);return y||u(),l=y.next,y.value},f=()=>{let y=o();for(;;){if(c("SQUARED"))y*=y;else if(c("CUBED"))y**=3;else if(r[l]==="PERCENT"&&r[l+1]!=="OF")l++,y/=100;else return y;i++}},g,H=()=>{let y=f();return c("TO","THE","POWER","OF")||c("TO","THE","POWER")||c("RAISED","TO")||c("POWER")?(i++,y**g()):y};g=()=>{if(c("MINUS")||c("NEGATIVE"))return-g();if(c("PLUS")||c("THE"))return g();if(c("SQUARE","ROOT","OF")||c("SQUARE","ROOT")||c("SQRT")||c("ROOT","OF")){i++;let y=g();return y<0&&u(),Math.sqrt(y)}return c("HALF","OF")||c("HALF")?(i++,g()/2):c("DOUBLE")||c("TWICE")?(i++,g()*2):c("TRIPLE")?(i++,g()*3):H()};let b=()=>{let y=g();for(;;){if(c("TIMES")||c("MULTIPLIED","BY")||c("X"))y*=g();else if(c("DIVIDED","BY")||c("OVER")){let I=g();I===0&&u("div0"),y/=I}else if(c("MOD")||c("MODULO")){let I=g();I===0&&u("div0"),y%=I}else if(c("PERCENT","OF"))y=y/100*g();else return y;i++}};d=()=>{let y=b();for(;;){if(c("PLUS")||c("ADDED","TO")||c("ADD"))y+=b();else if(c("MINUS")||c("TAKE","AWAY")||c("SUBTRACT"))y-=b();else return y;i++}};try{let y=d(),I=r[l];if(I==="LT"||I==="GT"||I==="LE"||I==="GE"||I==="EQ"||I==="NE"){l++;let w=d();i++,y=I==="LT"?y<w:I==="GT"?y>w:I==="LE"?y<=w:I==="GE"?y>=w:I==="EQ"?y===w:y!==w}return l!==r.length||typeof y=="number"&&!Number.isFinite(y)?null:{value:y,ops:i}}catch(y){return y.message==="div0"?{divideByZero:!0,value:NaN,ops:1}:null}}function Vn(e,t){if(t!==void 0&&t!==""){let a=Math.max(0,Math.min(10,parseInt(t,10)||0));return String(Number(e.toFixed(a)))}return String(Math.round(e*1e8)/1e8)}function Ar(e){let t=[];return/IES$/.test(e)&&t.push(`${e.slice(0,-3)}Y`),/(CH|SH|X|SS|O)ES$/.test(e)&&t.push(e.slice(0,-2)),/[^S]S$/.test(e)&&t.push(e.slice(0,-1)),t}function ir(e){let t=new Set,a=1;for(let n of e){let r=Pe(n,!1);r&&(t.add(r),a=Math.max(a,r.split(" ").length))}return{maxWords:a,phrases:t,sample:[...t][0]||"",match(n){return t.has(n)?n:Ar(n).find(r=>t.has(r))||""}}}var lr={number:{maxWords:8,sample:"7",match(e){let t=e.split(" "),a=lo(t,0);return a&&a.next===t.length?e:""}},calculation:{maxWords:30,sample:"12 TIMES 12",match(e){let t=Ja(e);return t&&t.ops>0&&typeof t.value!="boolean"?e:""}}},_a=new Set(["I","MY","ME","MINE","MYSELF"]),cr=new Set(["YOU","YOUR","YOURS","YOURSELF"]),mt=e=>e.charCodeAt(0)===60,qn=/^ZZSET([A-Z0-9_]+)ZZ$/,Ta=[],zn=new Set("SO WELL OK AND BUT UM UH HMM OH AH ALSO ACTUALLY ANYWAY LOL HAHA HA HEH HEHE AW AWW OOH WOW LISTEN LOOK HONESTLY BASICALLY SORRY JUST THEN YES".split(" ")),$n=new Set("THEN THOUGH ANYWAY ANYWAYS AGAIN EXACTLY PLEASE TOO ALREADY ACTUALLY MATE BUDDY DUDE BRO MAN PAL HUH EH RIGHT LOL HAHA THANKS".split(" ")),jn=new Set("ACTUALLY REALLY JUST EVEN BASICALLY LITERALLY HONESTLY TOTALLY SIMPLY".split(" ")),Va={IS:"ARE",ARE:"IS",DO:"DOES",DOES:"DO",HAS:"HAVE",HAVE:"HAS",WAS:"WERE",WERE:"WAS"},Xn=[["TO","BE","HONEST"],["I","GUESS"],["I","SUPPOSE"],["I","THINK"],["BY","THE","WAY"],["AS","WELL"],["RIGHT","NOW"],["AT","THE","MOMENT"],["OR","NOT"],["OR","WHAT"],["FOR","ME"],["THANK","YOU"]];function Jn(e){let t=0,a=e.length;for(;;){if(a-t>1&&$n.has(e[a-1])){a--;continue}let s=Xn.find(l=>a-t>l.length&&l.every((i,c)=>e[a-l.length+c]===i));if(s){a-=s.length;continue}if(a-t>1&&zn.has(e[t])){t++;continue}break}let n=t===0&&a===e.length?e:e.slice(t,a),r=n.filter(s=>!jn.has(s));return r.length&&r.length<n.length?r:n}var Qn=new Set("SAD BAD AWFUL TERRIBLE HORRIBLE TIRED EXHAUSTED EXHAUSTING ANNOYING ANNOYED ANGRY UPSET HATE HATED HATES WORST WORSE SICK ILL HURT HURTS PAIN PAINFUL LONELY ALONE DEPRESSED DEPRESSING STRESSED STRESSFUL WORRIED SCARED AFRAID BORING BORED HARD DIFFICULT TOUGH ROUGH BROKE LOST FAILED FAIL CRY CRYING CRIED DIED DEAD UNFAIR RUDE MEAN NERVOUS ANXIOUS FRUSTRATED FRUSTRATING DISAPPOINTED DISAPPOINTING SUCKS SUCKED UGH UNFORTUNATELY STRUGGLING STUCK MISERABLE UNHAPPY HEARTBROKEN DUMPED FIRED NIGHTMARE DISASTER MESS MISSED FORGOT RUINED DREADFUL GROSS NASTY STUPID DRAINING LOUSY".split(" ")),Zn=new Set("GOOD GREAT AWESOME AMAZING WONDERFUL FANTASTIC LOVE LOVED LOVELY HAPPY EXCITED EXCITING FUN NICE BEST BEAUTIFUL BRILLIANT EXCELLENT GLAD PROUD WON WIN PASSED PERFECT DELICIOUS ENJOY ENJOYED COOL SWEET YAY FINALLY PROMOTED ENGAGED HOLIDAY VACATION PARTY RELAXING RELAXED THRILLED INCREDIBLE LUCKY GORGEOUS TASTY YUM YUMMY CELEBRATING".split(" "));function xn(e){let t=0;return e.forEach((a,n)=>{let r=e[n-1]==="NOT"||e[n-1]==="NO"||e[n-1]==="NEVER"||e[n-2]==="NOT";Qn.has(a)?t+=r?1:-1:Zn.has(a)&&(t+=r?-1:1)}),t>0?"positive":t<0?"negative":"neutral"}var es=new Set("WHO WHAT WHERE WHEN WHY HOW WHICH WHOSE DO DOES DID CAN COULD WILL WOULD SHOULD IS ARE AM WAS WERE HAVE HAS ANY".split(" ")),ts=/ (I NEED|I WANT|I WOULD LIKE|I AM LOOKING FOR|I CANNOT|I COULD NOT|HOW DO I|HOW CAN I|CAN YOU HELP|PLEASE HELP|HELP ME|HELP WITH|PROBLEM|ISSUE|ERROR|BROKEN|NOT WORKING|DOES NOT WORK|LOCKED|COMPLAINT|MY (?:ORDER|ACCOUNT|ADDRESS|DELIVERY|PAYMENT|CARD|SUBSCRIPTION|BOOKING|PASSWORD|LOGIN|INVOICE|PARCEL|PACKAGE|REFUND|TICKET|APPOINTMENT|RESERVATION|PURCHASE)) /;function as(e){let t=Pe(e,!1);return/^[A-Z]{4,}$/.test(t)&&(!/[AEIOUY]/.test(t)||/[BCDFGHJKLMNPQRSTVWXZ]{6,}/.test(t))?"gibberish":ts.test(` ${t} `)?"request":/\?\s*$/.test(String(e))||es.has(t.split(" ")[0])?"question":"statement"}function Tr(e){if(!e||e.type==="text")return"";let t=Object.entries(e.attrs||{}).map(([a,n])=>` ${a}="${n}"`).join("");return`<${e.tag}${t}>${(e.children||[]).map(Tr).join("")}`}function tt(e){return e?e.type==="text"?e.value:(e.children||[]).map(tt).join(""):""}function Pt(e,t,a=0,n=0,r=[],s=null){if(a===e.length&&n===t.length)return r;if(a>=e.length)return null;let l=e[a];if(l==="#"||l==="^"){for(let c=n;c<=t.length;c++){let u=t.slice(n,c).join(" "),d=Pt(e,t,a+1,c,[...r,u],s);if(d)return d}return null}if(l==="_"||l==="*"){if(n>=t.length)return null;for(let c=n+1;c<=t.length;c++){let u=t.slice(n,c).join(" "),d=Pt(e,t,a+1,c,[...r,u],s);if(d)return d}return null}if(n>=t.length)return null;if(mt(l)){let c=s?s(l.slice(1,-1)):null;if(!c)return null;for(let u=Math.min(t.length,n+c.maxWords);u>n;u--){let d=c.match(t.slice(n,u).join(" "));if(!d)continue;let o=Pt(e,t,a+1,u,[...r,d],s);if(o)return o}return null}return(l.startsWith("$")?l.slice(1):l)===t[n]?Pt(e,t,a+1,n+1,r,s):null}var qt=new Set(["*","_","#","^"]);function os(e){let t=0,a=0;for(let s of e.patTokens)s.startsWith("$")?t=t*8+7:s==="#"?t=t*8+6:s==="_"?t=t*8+5:s==="^"?t=t*8+2:s==="*"?t=t*8+1:mt(s)?t=t*8+3:t=t*8+4,mt(s)?a+=.5:qt.has(s)||(a+=1);let n=e.topic!=="*"?1e12:0,r=e.that!=="*"?1e9:0;return n+r+a*1e6+t}var yr=new Set("A AN THE IS ARE AM BE DO DOES DID YOU YOUR I ME MY WE OUR IT ITS TO OF IN ON AT FOR AND OR SO WHAT WHEN WHERE WHO HOW WHY CAN COULD WOULD WILL SHOULD PLEASE TELL HAVE HAS THAT THIS THERE ANY SOME WITH ABOUT".split(" ")),hr=new Set([...yr].concat("GET GOT NEED WANT KNOW MUCH MANY LONG TAKE MAKE GO GOING JUST REALLY VERY ALSO TOO NOW THEN THAN FROM BY AS IF BUT NOT NO YES OK HI HELLO HEY THANK THANKS MORE MOST ALL EACH EVERY ANYTHING SOMETHING THING STUFF WAY KIND SORT LOT BIT GIVE SHOW SEE LOOK USE BEEN WAS WERE MIGHT MAY MUST LET HERE WHICH THEY THEM THEIR HE SHE HIS HER US ONE GOOD GREAT NEW RIGHT SURE QUESTION WONDER ASK SAY OUT UP DOWN OFF INTO OVER AGAIN STILL YET EVER NEVER ALWAYS TODAY LIKE DOING DONE HAD BEING DOE ACTUALLY MAYBE QUICK".split(" ")));function Et(e){let t=e;if(t.length<=3)return t;let a=(n,r,s="")=>t.endsWith(n)&&t.length-n.length>=r?(t=t.slice(0,t.length-n.length)+s,!0):!1;return!a("IES",2,"Y")&&!/(SS|US|IS)$/.test(t)&&a("S",3),a("ION",4)||a("MENT",3)||a("ING",3)||a("ED",4)||a("LY",4),t.length>5&&a("Y",4),t.length>6&&a("ER",4),t.length>4&&t[t.length-1]===t[t.length-2]&&!/[AEIOU]/.test(t[t.length-1])&&(t=t.slice(0,-1)),t.length>4&&a("E",3),t}var rs={price:"price prices pricing cost costs fee fees charge charges rate rates expensive cheap affordable quote tariff",shipping:"ship ships shipping shipped shipment delivery deliver delivered delivering postage freight courier dispatch parcel arrive arrives arrival",returns:"return returns returning refund refunds refunded exchange exchanges reimburse reimbursement",hours:"hours open opening opens close closes closing closed shut shuts schedule",contact:"contact contacting reach message enquiry inquiry enquire inquire",phone:"phone telephone call calling ring mobile",talk:"talk talking speak speaking chat chatting",email:"email emails emailing mail",location:"location located locations address where directions based office offices store stores shop shops branch branches showroom",buy:"buy buying bought purchase purchasing order ordering orders checkout",discount:"discount discounts coupon coupons promo promotion promotions sale sales deal deals voucher vouchers offer offers",account:"account accounts login signin signup register registration password profile",cancel:"cancel cancelling canceling cancellation cancelled unsubscribe terminate",payment:"pay paying paid payment payments card cards paypal invoice invoices billing bill visa mastercard",trial:"trial trials demo demos sample samples preview",support:"support help assist assistance helpdesk troubleshoot troubleshooting",warranty:"warranty warranties guarantee guaranteed guarantees",tracking:"track tracking tracked status",install:"embed embedding install installing installation integrate integration setup plugin widget",download:"download downloads downloading export exporting",docs:"docs documentation guide guides manual tutorial tutorials instructions",about:"about company business team story mission history",security:"safe safety secure security privacy private gdpr",jobs:"job jobs career careers hiring vacancy vacancies employment recruit recruiting",size:"size sizes sizing fit fits measurement measurements",features:"feature features function functions capability capabilities",stock:"stock available availability inventory"},wa=new Map,ns=new Map;for(let[e,t]of Object.entries(rs)){let a=t.toUpperCase().split(" ");ns.set(e,a);for(let n of a)wa.has(Et(n))||wa.set(Et(n),e)}var ss=[[["MONEY","BACK"],"REFUND"],[["GET","IN","TOUCH"],"CONTACT"],[["LOG","IN"],"LOGIN"],[["SIGN","IN"],"LOGIN"],[["SIGN","UP"],"REGISTER"],[["SET","UP"],"SETUP"],[["SEND","BACK"],"RETURN"],[["HOW","FAR"],"LOCATION"],[["IN","STOCK"],"AVAILABLE"],[["OPENING","TIMES"],"HOURS"],[["ON","MY","SITE"],"EMBED"],[["ON","MY","WEBSITE"],"EMBED"],[["ON","MY","PAGE"],"EMBED"],[["TO","MY","SITE"],"EMBED"],[["TO","MY","WEBSITE"],"EMBED"],[["HOW","MUCH"],"PRICE",["IS","DOES","DO","ARE","FOR","WOULD","WILL","IT","THAT","THIS"]]];function is(e){let t=e;for(let[a,n,r]of ss)for(let s=0;s+a.length<=t.length;s++){if(!a.every((i,c)=>t[s+c]===i))continue;let l=t[s+a.length];r&&l!==void 0&&!r.includes(l)||(t=[...t.slice(0,s),n,...t.slice(s+a.length)])}return t}function ut(e){if(hr.has(e))return"";let t=Et(e);if(t.length<2||hr.has(t))return"";let a=wa.get(t);return a?`@${a}`:t}function ls(e){let t=e.join(" ").toLowerCase();return t?t[0].toUpperCase()+t.slice(1):""}var cs=new Set("star thatstar topicstar bot get set think srai sr random li condition uppercase lowercase formal sentence person person2 date time size version input that request response br emote gesture reply button chip suggest oob chips map calc explode count daysuntil fallback try name value text postback persona showcase tour stop".split(" ")),pr="";function dr(e,t,a){if(Math.abs(e.length-t.length)>a)return a+1;let n=e.length+1,r=t.length+1,s=null,l=Array.from({length:r},(i,c)=>c);for(let i=1;i<n;i++){let c=[i],u=i;for(let d=1;d<r;d++){let o=e[i-1]===t[d-1]?0:1,f=Math.min(l[d]+1,c[d-1]+1,l[d-1]+o);s&&i>1&&d>1&&e[i-1]===t[d-2]&&e[i-2]===t[d-1]&&(f=Math.min(f,s[d-2]+1)),c[d]=f,f<u&&(u=f)}if(u>a)return a+1;s=l,l=c}return l[r-1]}var hs=new Set("AND OR WHAT ABOUT HOW IS ARE THERE ANY DO YOU HAVE GOT A AN THE ALSO TOO THEN PLEASE FOR OF IN WITH".split(" ")),ps=new Set(["IT","THEY","THEM","THAT","THOSE","THIS","THESE","ONE","THERE"]);function ur(e,t){for(let a=Math.min(e.maxWords,t.length);a>=1;a--)for(let n=0;n+a<=t.length;n++){let r=e.match(t.slice(n,n+a).join(" "));if(r)return{member:r,rest:[...t.slice(0,n),...t.slice(n+a)]}}return null}function ds(e){let t=e.category;return t.layer!=="base"||t.firm||t.literalOnly||t.that==="*"&&t.topic==="*"?!1:e.stars.some(a=>a.split(" ").some(n=>n&&ut(n)!==""))}var us=e=>e.layer==="custom"&&(e.keywordIdeas.size>0||!e.patTokens.some(t=>t==="*"||t==="_")),qa=e=>e.layer==="custom"||e.requires.length>0;function ya(e){return String(e||"").trim().toLowerCase().replace(/\s+/g," ")}var N,fa,fr,Qa,zt,Ia,ra,Sa,na,Za,ba,Ha,xa,Na,Ve,Ir,eo,Sr,to,sa,br,Hr,Nr,Rr,ia,ao,Ee,oo,Wa=class{constructor(t={}){yo(this,N);this.botProps={name:"Aria",role:"Website Companion",company:"bot.computer",website:"https://bot.computer",...t.botProps||{}},this.vars=new Map([["topic","*"]]),this.layers={custom:[],base:[]},this.categories=[],this.vocabulary=new Set,this.quickChips=[],this.xmlBotProps={},this.lastBotThat="",this.history=[],this.fallbackStreak=0,this._randomMemory=new WeakMap,this._defs={custom:{sets:new Map,maps:new Map},base:{sets:new Map,maps:new Map}},this._followups={},this._justVaried=!1,this._resolvingEntity=!1,this._setLookup=a=>L(this,N,zt).call(this,a),this._sources={custom:"",base:""},this._idf=new Map,this._answerIds=new Map,this.persona=null,this._personaConfig=null,this._personaXml=null,this._personaSays=new Map,this._personaMemory={},this.random=typeof t.random=="function"?t.random:Math.random,t.baseXml&&this.loadBaseXML(t.baseXml),t.xml&&this.loadXML(t.xml),t.persona&&this.setPersona(t.persona)}setPersona(t){return this._personaConfig=_t(t),L(this,N,fa).call(this),this.persona}setBotProps(t){Object.assign(this.botProps,t||{});try{if(this._sources.base){let a=L(this,N,Qa).call(this,this._sources.base);this.layers.base=a.categories,this._defs.base={sets:a.sets,maps:a.maps}}if(this._sources.custom){let a=L(this,N,ba).call(this,this._sources.custom,"custom");this.layers.custom=a.categories,this._defs.custom={sets:a.sets,maps:a.maps},this.quickChips=a.quickChips,this.xmlBotProps=a.xmlBotProps,this._personaXml=a.persona,L(this,N,fa).call(this)}L(this,N,Ha).call(this)}catch{}}sampleStars(t){let a=[];for(let n of t.patTokens)n==="*"||n==="_"?a.push("\u2026"):n==="#"||n==="^"?a.push(""):mt(n)&&a.push(L(this,N,zt).call(this,n.slice(1,-1))?.sample||"\u2026");return a}samplePhrase(t){let a=[];for(let n of t.patTokens)if(n==="*"||n==="_")a.push("something");else{if(n==="#"||n==="^")continue;if(mt(n)){let r=L(this,N,zt).call(this,n.slice(1,-1));if(!r||!r.sample)return"";a.push(r.sample)}else a.push(n.replace(/^\$/,""))}return a.join(" ").toLowerCase()}previewTemplate(t,a=[]){let n=r=>{if(r.type==="text")return r.value;let s=()=>(r.children||[]).map(n).join("");switch(r.tag){case"star":{let l=a[Math.max(1,parseInt(r.attrs.index||"1",10))-1];return l===void 0?"\u2026":l.toLowerCase()}case"map":{let l=L(this,N,Ia).call(this,(r.attrs.name||"").toLowerCase()),i=Pe(s(),!1);return l&&l.entries.get(i)||"\u2026"}case"srai":return`\u2192 ${s().toLowerCase()}`;case"bot":{let l=(r.attrs.name||"").toLowerCase();return String(this.botProps[l]||this.xmlBotProps?.[l]||"\u2026")}case"random":case"condition":{let l=(r.children||[]).find(i=>i.type==="element"&&i.tag==="li");return l?n(l):s()}case"tour":{let l=Fa(r)[0];return l?" "+l.children.map(n).join(""):""}case"stop":case"think":case"emote":case"gesture":case"showcase":case"reply":case"button":case"chip":case"chips":case"suggest":case"oob":return"";case"thatstar":case"topicstar":case"get":case"input":case"that":case"request":case"response":case"sr":case"try":case"date":case"time":case"calc":case"count":case"daysuntil":return"\u2026";case"fallback":case"name":case"value":return"";case"br":return" ";default:return s()}};return gt(n(t)).replace(/\s+/g," ").replace(/\s+([,.!?;:])/g,"$1").trim()}lint(t=12){let a=[],n=(u,d)=>{a.length<t&&!a.some(o=>o.line===u&&o.message===d)&&a.push({line:u,message:d})},r={activeTopic:"*",activeTopicWords:["*"],lastThatWords:[]},s=new Map,l=new Set,i=(u,d)=>{for(let o of u.matchAll(/\[([^\]\n]{1,60})\]/g)){let f=o[1].trim();if(!(!/^[a-zA-Z_/]/.test(f)||/(^|[,\s])\/?sing\b/i.test(f)))for(let g of f.split(/[,\s]+/).filter(Boolean)){let H=g.split("=")[0].toLowerCase();if(Er(g)||Xa(g)||ja.has(H)||Object.prototype.hasOwnProperty.call($a,H)||g.includes("="))continue;let b=[...mr,...Ln].find(y=>dr(y,H.replace(/[-_]/g,""),2)<=(H.length>4?2:1));n(d,`[${g}] is not an action or voice style, so it is left out.${b?` Did you mean [${b}]?`:""}`)}}},c=(u,d,o)=>{if(u.type==="text"){i(u.value,d);return}let f=u.line||d;if(!cs.has(u.tag))n(f,`<${u.tag}> is not a tag this engine supports. Its contents are used as plain text.`);else if(u.tag==="tour")Fa(u).length||n(f,"<tour> needs at least one <stop> with a valid target."),u.children.some(g=>g.type==="element"?g.tag!=="stop":g.value.trim())&&n(f,"Put each tour explanation and its gestures inside a <stop>.");else if(u.tag==="stop")o!=="tour"&&n(f,"<stop> belongs directly inside a <tour>."),$t(u.attrs.target)||n(f,'<stop> needs a literal target such as "pricing". Use a letter followed by letters, digits, underscores or hyphens, up to 64 characters total.');else if(u.tag==="showcase")$t(u.attrs.target)?u.children.some(g=>g.type==="element"||g.value.trim())&&n(f,"Only the target attribute of <showcase> is used. Put speech and gestures beside the tag."):n(f,'<showcase> needs a target such as "pricing". Start with a letter and use up to 64 letters, digits, underscores or hyphens.');else if(u.tag==="bot"){let g=(u.attrs.name||"").toLowerCase();g&&!String(this.botProps[g]||this.xmlBotProps?.[g]||"").trim()&&n(f,`<bot name="${g}"/> has no value yet, so nothing is said there.`)}else if(u.tag==="srai"&&(u.children||[]).every(g=>g.type==="text")){let g=Pe(tt(u),!1),H=g.split(" ");if(g&&!L(this,N,Ve).call(this,H,!1,r)&&!L(this,N,Ve).call(this,H,!1,r,!0)){let b=tt(u).replace(/\s+/g," ").trim();n(f,`<srai>${b}</srai> does not lead to any rule, so this answer falls through to the fallback.`)}}u.tag==="map"&&u.attrs.name&&!L(this,N,Ia).call(this,u.attrs.name.toLowerCase())&&n(f,`The map "${u.attrs.name}" is not defined, so nothing is looked up there.`);for(let g of u.children||[])c(g,f,u.tag)};for(let u of this.layers.custom){for(let f of u.sets)L(this,N,zt).call(this,f)||n(u.line,`The set "${f}" is not defined, so the pattern "${u.pattern}" can never match.`);let d=`${u.pattern}${u.that}${u.topic}`,o=s.get(d);if(o&&o.template!==u.template?n(u.line,`The pattern "${u.pattern}" is already used on line ${o.line}. Only one of them can answer.`):o||s.set(d,u),!l.has(u.template)){l.add(u.template);for(let f of u.template.children||[])c(f,u.template.line||u.line)}}return a}warmUp(){for(let t of["hello there","what are your fees for postage please","xyzzy plugh frobnicate","i like hiking a lot"])try{this.resolve(t)}catch{}}exportSession(){let{frame:t,entity:a,result:n}=this._followups;return{vars:[...this.vars.entries()],lastBotThat:this.lastBotThat,history:this.history.slice(-12),fallbackStreak:this.fallbackStreak,followups:{frame:t?{...t,stars:[...t.stars]}:null,entity:a?{...a}:null,result:n?{...n}:null,justVaried:this._justVaried}}}importSession(t){if(!(!t||typeof t!="object"))try{this.resetSession(),Array.isArray(t.vars)&&(this.vars=new Map(t.vars.filter(i=>Array.isArray(i)&&i.length===2))),this.vars.has("topic")||this.vars.set("topic","*"),typeof t.lastBotThat=="string"&&(this.lastBotThat=t.lastBotThat),Array.isArray(t.history)&&(this.history=t.history.slice(-12).filter(i=>typeof i?.user=="string"&&typeof i?.bot=="string")),this.fallbackStreak=Number(t.fallbackStreak)||0;let{frame:a,entity:n,result:r,justVaried:s}=t.followups||{},l=(i,c)=>Number.isInteger(i?.remaining)&&i.remaining>=0&&i.remaining<=c;l(a,2)&&(a.layer==="custom"||a.layer==="base")&&typeof a.pattern=="string"&&Array.isArray(a.stars)&&a.stars.every(i=>typeof i=="string")&&(this._followups.frame={pattern:a.pattern,layer:a.layer,stars:[...a.stars],remaining:a.remaining}),l(n,3)&&typeof n.phrase=="string"&&(this._followups.entity={phrase:n.phrase,remaining:n.remaining}),l(r,3)&&typeof r.value=="string"&&r.value.trim()&&Number.isFinite(Number(r.value))&&(this._followups.result={value:r.value,remaining:r.remaining}),this._justVaried=s===!0}catch{this.resetSession()}}resetSession(){this._followups={},this._justVaried=!1,this.vars.clear(),this.vars.set("topic","*"),this.lastBotThat="",this.history=[],this.fallbackStreak=0}loadXML(t){let a=L(this,N,ba).call(this,t,"custom");return this._sources.custom=String(t||""),this.layers.custom=a.categories,this._defs.custom={sets:a.sets,maps:a.maps},this.quickChips=a.quickChips,this.xmlBotProps=a.xmlBotProps,this._personaXml=a.persona,L(this,N,fa).call(this),L(this,N,Ha).call(this),{valid:!0,categories:a.categories.length,quickChips:a.quickChips,botProps:{...a.xmlBotProps,...this.botProps}}}loadBaseXML(t){let a=t?L(this,N,Qa).call(this,String(t)):{categories:[],sets:new Map,maps:new Map};return this.layers.base=a.categories,this._defs.base={sets:a.sets,maps:a.maps},this._sources.base=String(t||""),L(this,N,Ha).call(this),{valid:!0,categories:this.layers.base.length}}resolve(t){let a=Pe(t,!1);if(!a)return null;let n=L(this,N,Hr).call(this,a.split(" ")).map(W=>L(this,N,Ir).call(this,W)).flatMap(W=>ht(Ra,W)?Ra[W].split(" "):[W]),r=L(this,N,Na).call(this),s=W=>W.layer==="custom"||W.literalOnly||W.firm||W.sets.length===W.patTokens.length||W.that!=="*"||W.topic!=="*",l=W=>{let _=L(this,N,Ve).call(this,W,!1,r),j=null;return _&&ds(_)&&(j=_,_=L(this,N,Ve).call(this,W,!1,r,!1,!1,!0)),{hit:_,followUp:j}},{hit:i,followUp:c}=l(n);if(i&&i.category.layer==="base"&&!i.category.firm&&i.category.that==="*"&&i.category.topic==="*"){let W=L(this,N,Ve).call(this,n,!1,r,!1,!0,!1,us);if(W)return{...W,kind:"exact"}}if(i&&s(i.category))return{...i,kind:"exact"};let u=Jn(n);if(u!==n){let W=l(u);if(W.hit&&s(W.hit.category))return{...W.hit,kind:"exact"};W.hit&&(n=u,i=W.hit,c=W.followUp||c)}let d=null;if(i&&(d=i,i=L(this,N,Ve).call(this,n,!1,r,!1,!0),i))return{...i,kind:"exact"};let o=!!(d||c),f=is(n);if(i=(f!==n?L(this,N,Ve).call(this,f,!1,r,!1,o):null)||L(this,N,to).call(this,f,r,o),i)return{...i,kind:"synonym"};if(n.some(W=>ht(Va,W))&&(i=L(this,N,Ve).call(this,n.map(W=>ht(Va,W)?Va[W]:W),!1,r,!1,o),i))return{...i,kind:"synonym"};let g=L(this,N,eo).call(this,f),H=f!==n?L(this,N,eo).call(this,n):null;for(let W of[H,g])if(W&&(i=L(this,N,Ve).call(this,W,!1,r,!1,o)||L(this,N,to).call(this,W,r,o),i))return{...i,kind:"typo"};let b=g||f;if(i=L(this,N,Sr).call(this,b,r,o,g?.75:.6),i)return{...i,kind:"loose"};let y=L(this,N,br).call(this,b);if(y.hit)return{...y.hit,kind:"meaning",also:y.also?{...y.also,kind:"meaning"}:null};if(d)return{...d,kind:"exact"};if(c)return{...c,kind:"exact"};let I=this._followups.frame;if(I&&!this._resolvingEntity&&n.length<=6&&!n.some(W=>_a.has(W))){let W=this.layers[I.layer].find(B=>B.pattern===I.pattern&&B.continuable&&B.sets.length===1&&(!B.requires.length||L(this,N,na).call(this,B.requires))),_=W&&L(this,N,zt).call(this,W.sets[0]),j=_&&ur(_,n);if(j&&j.rest.every(B=>hs.has(B))){let B=W.patTokens.filter(J=>qt.has(J)||mt(J));if(I.stars.length===B.length){let J=[...I.stars];return J[B.findIndex(mt)]=j.member,{category:W,stars:J,thatStars:[],topicStars:[],kind:"followup"}}}}let w=this._followups.result;if(w&&!this._resolvingEntity){let W=n.findIndex(j=>j==="THAT"||j==="IT"),_=W<0&&Fn.has(u[0]);if(W>=0||_){let j=_?`${w.value} ${u.join(" ")}`:[...n.slice(0,W),String(w.value),...n.slice(W+1)].join(" "),B=Ja(j);if(B&&B.ops>0){this._resolvingEntity=!0;try{let J=this.resolve(j);if(J&&J.kind!=="fallback")return{...J,kind:"followup"}}finally{this._resolvingEntity=!1}}}}let K=this._followups.entity;if(K&&!this._resolvingEntity){let W=n.findIndex(_=>ps.has(_));if(W>=0){this._resolvingEntity=!0;try{let _=this.resolve([...n.slice(0,W),K.phrase,...n.slice(W+1)].join(" "));if(_&&_.kind!=="fallback"&&_.kind!=="chat"&&(qa(_.category)||_.category.sets.length>0))return{..._,kind:"followup"}}finally{this._resolvingEntity=!1}}}return i=(u!==n?L(this,N,Ve).call(this,u,!1,r,!0):null)||L(this,N,Ve).call(this,n,!1,r,!0)||(f!==n?L(this,N,Ve).call(this,f,!1,r,!0):null)||(g?L(this,N,Ve).call(this,g,!1,r,!0):null),i?{...i,kind:"chat"}:(i=L(this,N,Ve).call(this,n,!0,r),i?{...i,kind:"fallback",related:y.related}:null)}findMatch(t){let a=Pe(t,!1);return a?L(this,N,Ve).call(this,a.split(" "),!0):null}reply(t){let a=String(t||"").trim();if(!a)return{speechText:"",displayText:"",chips:this.quickChips.slice(0,4),emote:null,showcase:"",tour:[],cues:[],cueWords:0,matchedPattern:null,matchedLayer:null,matchKind:"none"};let n=[],r=rr(a),s=r.length>1&&Wn.has(Pe(r[0],!1)),l=s?1:0,i=(V,q,ee)=>q&&q.kind!=="fallback"&&!n.some(ie=>ie.hit.category===q.category)?(n.push({text:V,hit:q,inputIndex:ee}),!0):!1;for(let V=l;V<Math.min(r.length,l+4);V++){let q=s&&V===l?`${r[0].replace(/[.!?]+$/,"")} ${r[V]}`:r[V],ee=q.split(/\s+(?:and|&|plus|also|but)\s+/i);if(ee.length===2){let F=this.resolve(q),re=F?.category.patTokens;if(F?.kind==="exact"&&re.some(te=>["AND","PLUS","ALSO","BUT"].includes(te))&&!re.some(te=>qt.has(te))){i(q,F,V);continue}let[Ae,at]=ee.map(te=>this.resolve(te)),De=te=>te&&te.kind!=="fallback"&&!te.category.isCatchAll;if(De(Ae)&&De(at)&&L(this,N,sa).call(this,Ae.category)!==L(this,N,sa).call(this,at.category)){i(ee[0],Ae,V),i(ee[1],at,V);continue}}let ie=this.resolve(q);i(q,ie,V),ie&&ie.also&&i(q,ie.also,V)}let c=!1,u=[];if(!n.length){let V=this.resolve(a);V&&n.push({text:a,hit:V,inputIndex:r.length-1}),c=!V||V.kind==="fallback",u=V&&V.related||[]}this.vars.set("didyoumean",u.length?"yes":"");let d=this.fallbackStreak;this.fallbackStreak=c?this.fallbackStreak+1:0,L(this,N,Nr).call(this,a);let o={chips:[],emote:null,showcase:"",tour:null,streakBefore:d,inputs:r},f=[];for(let V of n.slice(0,3)){o.inputIndex=V.inputIndex;let q=L(this,N,ia).call(this,V.hit,V.text,0,o).replace(/\s+/g," ").trim();q&&f.push(q)}let g=n.length===1&&n[0].hit.kind!=="fallback"&&o.answeredBy||n[0]?.hit||null;(g&&g.kind==="fallback"||o.fellBack)&&(c=!0),o.related&&o.related.length&&(u=o.related);let H=c?"":o.showcase,b=c?[]:o.tour||[];b[0]?.text&&f.push(b[0].text);let y=f.length||H||b.length?f.join(" "):`I'm not sure about that yet, but I'm happy to help with questions about ${this.botProps.company||"our site"}!`,I=String(this.vars.get("voicestyle")||"").trim().toLowerCase(),w=b.length?y:L(this,N,Rr).call(this,y,{isFallback:c,first:g,plans:n,sideEffects:o,style:I}),K=V=>{let q=io(V&&I&&ja.has(I)?`[${I}] ${V}`:V);return{speechText:q.speechText,displayText:gt(V),cues:q.cues,cueWords:q.wordCount}},W=K(w),_=b.map((V,q)=>({target:V.target,...q===0?W:K(V.text)})),j=gt(y),B=or(j);this.lastBotThat=B[B.length-1]||j,this.history.push({user:a,bot:j}),this.history.length>50&&this.history.shift();for(let[V,q]of Object.entries(this._followups))q.remaining===0?delete this._followups[V]:q.remaining--;!c&&g&&g.category.varies&&!n.some(V=>V.hit.category.replaysLastAsk||V.hit.category.that!=="*")&&this.vars.set("lastask",a);let J=Pe(a,!1).split(" "),we=[...[...this._defs.base.maps.values()].map(V=>V.keys),...this._defs.custom.sets.values(),...[...this._defs.custom.maps.values()].map(V=>V.keys)];for(let V of we){let q=ur(V,J);q&&(this._followups.entity={phrase:q.member,remaining:3})}o.calcValue!==void 0&&(this._followups.result={value:o.calcValue,remaining:3}),this._justVaried=!!(!c&&g&&g.category.varies),!c&&g&&g.category.continuable&&g.category.sets.length===1&&g.stars&&(this._followups.frame={layer:g.category.layer,pattern:g.category.pattern,stars:[...g.stars],remaining:2});let D=new Set,$=o.chips.filter(V=>!D.has(V.label)&&D.add(V.label)).slice(0,5),Z=$;if(c){let V=$.length?$:this.quickChips.map(ee=>({label:ee,query:ee})),q=new Set(u.map(ee=>ee.label.toLowerCase()));Z=[...u,...V.filter(ee=>!q.has(ee.label.toLowerCase()))].slice(0,4)}let Me=W.cues.find(V=>V.type==="action");return{...W,chips:Z,emote:Me?Me.name:null,showcase:H,tour:_,matchedPattern:g?g.category.pattern:null,matchedLayer:g?g.category.layer:null,matchKind:o.fellBack?"fallback":g?g.kind:"none"}}};N=new WeakSet,fa=function(){let t=this._personaXml,a=t&&t.fields.id&&this._personaConfig&&t.fields.id!==this._personaConfig.id?{}:this._personaConfig||{};if(this.persona=t?_t({...a,...t.fields}):this._personaConfig,this._personaSays=new Map,this._personaMemory={},!!this.persona){for(let[n,r]of Object.entries(Xo(this.persona))){let s=L(this,N,fr).call(this,r);s&&this._personaSays.set(n,s)}if(t)for(let[n,r]of Object.entries(t.says))this._personaSays.set(n,{type:"element",tag:"random",attrs:{},children:r})}},fr=function(t){let a=r=>`<random>${r.map(s=>`<li>${s}</li>`).join("")}</random>`,n=r=>ar(r).children.find(s=>s.type==="element"&&s.tag==="random")||null;try{return n(a(t.map(Ka)))}catch{try{return n(a(t.map(r=>Ka(bn(r)))))}catch{return null}}},Qa=function(t){let a=s=>String(this.botProps[s]??"").trim(),n=Ta.find(s=>s.xml===t&&Object.entries(s.props).every(([l,i])=>a(l)===i));if(n)return n.parsed;let r=L(this,N,ba).call(this,t,"base");return Ta.unshift({xml:t,props:r.patternProps,parsed:r}),Ta.length>4&&(Ta.length=4),r},zt=function(t){for(let a of[this._defs.custom,this._defs.base]){let n=a.sets.get(t);if(n)return n;let r=a.maps.get(t);if(r)return r.keys}return ht(lr,t)?lr[t]:null},Ia=function(t){return this._defs.custom.maps.get(t)||this._defs.base.maps.get(t)||null},ra=function(t,a,n){if(t.attrs&&t.attrs[a]!==void 0)return t.attrs[a];let r=(t.children||[]).find(s=>s.type==="element"&&s.tag===a);return r?L(this,N,Ee).call(this,r.children,n).trim():void 0},Sa=function(t,a){return(t.children||[]).filter(n=>!(n.type==="element"&&a.includes(n.tag)))},na=function(t){return t.some(a=>String(this.botProps[a]||this.xmlBotProps?.[a]||"").trim()!=="")},Za=function(t){if(t.type==="text")return t.value;if(t.tag==="bot"){let a=String(this.botProps[(t.attrs.name||"").toLowerCase()]??"").trim();return this._patternProps&&(this._patternProps[(t.attrs.name||"").toLowerCase()]=a),a?` ${a} `:pr}if(t.tag==="set"){let a=(t.attrs.name||tt(t)).trim().toUpperCase().replace(/[^A-Z0-9_]+/g,"_");return a?` ZZSET${a}ZZ `:""}return(t.children||[]).map(a=>L(this,N,Za).call(this,a)).join("")},ba=function(t,a){let n=ar(t),r=n.children.find(g=>g.type==="element"&&g.tag==="aiml")||n,s=[],l=[],i={},c=new Map,u=new Map,d=null;this._patternProps={};let o=(g,H="*")=>{let b=[],y=null,I=null;for(let $ of g.children||[])$.type==="element"&&($.tag==="pattern"?b.push($):$.tag==="that"?y=$:$.tag==="template"&&(I=$));if(!b.length||!I)return;let w=Tr(I),K=String(g.attrs.requires||"").split("|").map($=>$.trim().toLowerCase()).filter(Boolean),W=new Set(Pe(gt(tt(I)),!1).split(" ").map(ut).filter(Boolean).slice(0,60)),_=(I.children||[]).filter($=>$.type!=="text"||$.value.trim()),j=_.length===1&&_[0].tag==="srai"&&(_[0].children||[]).every($=>$.type==="text")?Pe(tt(_[0]),!1):"",B=y&&Pe(tt(y),!0)||"*",J=B.split(" ").filter(Boolean),we=Pe(H,!0)||"*",D=we.split(" ").filter(Boolean);for(let $ of b){let Z=L(this,N,Za).call(this,$),Me=Z.includes("|")?Z.split("|"):[Z];for(let V of Me){if(V.includes(pr))continue;let q=Pe(V,!0);if(!q)continue;let ee=q.split(" ").filter(Boolean).map(re=>{let Ae=qn.exec(re);return Ae?`<${Ae[1].toLowerCase()}>`:re}),ie=ee.filter(re=>!qt.has(re)&&!mt(re)).map(re=>re.startsWith("$")?re.slice(1):re),F={pattern:ee.join(" "),patTokens:ee,sets:ee.filter(mt).map(re=>re.slice(1,-1)),late:g.attrs.late==="true",firm:g.attrs.firm==="true",personaOff:g.attrs.persona==="off",varies:/<random\b/i.test(w),continuable:B==="*"&&we==="*"&&(/<map\b/i.test(w)||!/<think\b/i.test(w)),that:B,thatTokens:J,topic:we,topicTokens:D,template:I,line:g.line||1,start:g.start??-1,layer:a,literals:ie,literalOnly:ie.length===ee.length,replaysLastAsk:/<get name="lastask"/i.test(w),stems:ie.map(Et),looseKeys:ie.map(re=>ut(re)||Et(re)),requires:K,keywordIdeas:new Set(ie.map(ut).filter(Boolean)),answerIdeas:W,needsStar:/<(star|sr|thatstar|topicstar)\b/i.test(w),selfMatching:!ee.some(re=>re==="*"||re==="_"||mt(re)),aliasOf:j,isCatchAll:ee.every(re=>qt.has(re))&&B==="*"&&we==="*"};F.score=os(F),s.push(F)}}};for(let g of r.children||[])if(g.type==="element"){if(g.tag==="bot"||g.tag==="property"||g.tag==="meta"){let H=g.attrs.name||g.attrs.key,b=g.attrs.value??tt(g).trim();H&&b&&(H.toLowerCase()==="chip"||H.toLowerCase()==="suggest"?l.push(b):i[H.toLowerCase()]=b)}else if(g.tag==="chips"||g.tag==="suggestions"){for(let H of g.children||[])if(H.type==="element"){let b=tt(H).trim();b&&l.push(b)}}else if(g.tag==="set"&&g.attrs.name){let H=(g.children||[]).filter(y=>y.type==="element").map(y=>tt(y)),b=H.length?H:tt(g).split(/[,;\n]+/);c.set(g.attrs.name.toLowerCase(),ir(b))}else if(g.tag==="map"&&g.attrs.name){let H=new Map,b=(y,I)=>{let w=Pe(y,!1);w&&String(I).trim()&&H.set(w,String(I).trim())};for(let y of g.children||[])if(y.type==="element")b(y.attrs.key??y.attrs.name??"",tt(y));else for(let I of y.value.split(/\n+/)){let w=I.search(/[:=]/);w>0&&b(I.slice(0,w),I.slice(w+1))}u.set(g.attrs.name.toLowerCase(),{entries:H,keys:ir([...H.keys()])})}else if(g.tag==="persona")d=er(g,tt);else if(g.tag==="category")o(g,"*");else if(g.tag==="topic"){let H=g.attrs.name||"*";for(let b of g.children||[])b.type==="element"&&b.tag==="category"&&o(b,H)}}let f=this._patternProps;return this._patternProps=null,{categories:s,quickChips:l,xmlBotProps:i,sets:c,maps:u,patternProps:f,persona:d}},Ha=function(){this.categories=[...this.layers.custom,...this.layers.base].sort((l,i)=>i.score-l.score);let t=new Set;for(let l of this.categories){for(let i of l.literals)t.add(i);for(let i of l.thatTokens)qt.has(i)||t.add(i)}for(let l of[this._defs.custom,this._defs.base])for(let i of[...l.sets.values(),...[...l.maps.values()].map(c=>c.keys)])for(let c of i.phrases)for(let u of c.split(" "))t.add(u);this.vocabulary=t;let a=new Map;for(let l of t){let i=ut(l);i&&(a.has(i)||a.set(i,[]),a.get(i).push(l))}this._wordsByIdea=a;let n=new Map,r=new Set;for(let l of this.categories)if(l.keywordIdeas.size){r.add(l.template);for(let i of l.keywordIdeas)n.has(i)||n.set(i,new Set),n.get(i).add(l.template)}let s=r.size;this._idf=new Map([...n].map(([l,i])=>[l,Math.log(1+s/(1+i.size))])),this._answerIds=new Map},xa=function(t,a){let n=[];if(t.topic!=="*"&&(a.activeTopic==="*"||(n=Pt(t.topicTokens,a.activeTopicWords),!n)))return null;let r=[];return t.that!=="*"&&(!a.lastThatWords.length||(r=Pt(t.thatTokens,a.lastThatWords),!r))?null:{topicStars:n,thatStars:r}},Na=function(){let t=Pe(this.vars.get("topic")||"*",!1)||"*",a=Pe(this.lastBotThat||"",!1);return{activeTopic:t,activeTopicWords:t==="*"?["*"]:t.split(" "),lastThatWords:a?a.split(" "):[]}},Ve=function(t,a,n=L(this,N,Na).call(this),r=!1,s=!1,l=!1,i=null){let c=new Set(t);for(let u of this.categories){if((u.isCatchAll?!a||r:u.late!==r)||s&&!qa(u)||l&&(u.that!=="*"||u.topic!=="*")||i&&!i(u))continue;let d=!0;for(let g of u.literals)if(!c.has(g)){d=!1;break}if(!d||u.requires.length&&!L(this,N,na).call(this,u.requires))continue;let o=L(this,N,xa).call(this,u,n);if(!o)continue;let f=Pt(u.patTokens,t,0,0,[],this._setLookup);if(f)return{category:u,stars:f,thatStars:o.thatStars,topicStars:o.topicStars}}return null},Ir=function(t){if(!/([A-Z])\1\1/.test(t))return t;let a=t.match(/([A-Z])\1*/g)||[t],n=a.map((r,s)=>r.length>=3?s:-1).filter(r=>r>=0).slice(0,4);for(let r=0;r<1<<n.length;r++){let s=a.map((l,i)=>{let c=n.indexOf(i);return c<0?l.length>=3?l[0]:l:r>>c&1?l[0]+l[0]:l[0]}).join("");if(this.vocabulary.has(s))return s}return a.map(r=>r.length>=3?r[0]:r).join("")},eo=function(t){let a=!1,n=t.map(r=>{if(r.length<4||this.vocabulary.has(r)||/\d/.test(r)||wa.has(Et(r))||this._wordsByIdea.has(ut(r)))return r;let s=r.length>=8?2:1,l="",i=s+1,c=!1;for(let u of this.vocabulary){if(u[0]!==r[0]||u.length<3)continue;let d=dr(r,u,s);d<i?(l=u,i=d,c=!1):d===i&&d<=s&&(c=!0)}return l&&!c?(a=!0,l):r});return a?n:null},Sr=function(t,a=L(this,N,Na).call(this),n=!1,r=.6){let s=new Set(t.map(d=>ut(d)||Et(d))),l=[...new Set(t.map(ut).filter(Boolean))],i=t.some(d=>_a.has(d)),c=t.some(d=>cr.has(d)),u=null;for(let d of this.categories){if(!d.literalOnly||d.late||d.stems.length<2||t.length>d.stems.length+2||!d.keywordIdeas.size||n&&!qa(d)||d.requires.length&&!L(this,N,na).call(this,d.requires)||l.some(K=>!d.keywordIdeas.has(K)))continue;let o=d.literals.some(K=>_a.has(K)),f=d.literals.some(K=>cr.has(K));if(i&&!o&&f||c&&!f&&o)continue;let g=0,H=0,b=0;for(let K=0;K<d.stems.length;K++){let W=s.has(d.looseKeys[K]);W&&g++,yr.has(d.stems[K])||(H++,W&&b++)}if(!H||b<H)continue;let y=g/d.stems.length;if(y<r)continue;let I=L(this,N,xa).call(this,d,a);if(!I)continue;let w=b*10+y;(!u||w>u.quality)&&(u={quality:w,hit:{category:d,stars:[],thatStars:I.thatStars,topicStars:I.topicStars}})}return u?u.hit:null},to=function(t,a,n=!1){let r=t.map(c=>{if(this.vocabulary.has(c))return null;let u=ut(c),d=u?this._wordsByIdea.get(u):null;if(!d||!d.length)return null;let o=Et(c);return[...d].sort((f,g)=>+(Et(g)===o)-+(Et(f)===o)).slice(0,8)}),s=r.map((c,u)=>c?u:-1).filter(c=>c>=0);if(!s.length)return null;let l=c=>{let u=t.map((d,o)=>r[o]?r[o][c[o]||0]:d);return L(this,N,Ve).call(this,u,!1,a,!1,n)},i=l({});for(let c=0,u=0;!i&&c<s.length&&u<20;c++)for(let d=1;!i&&d<r[s[c]].length&&u<20;d++,u++)i=l({[s[c]]:d});return i},sa=function(t){if(!t.aliasOf)return t.template;if(!this._answerIds.has(t.aliasOf)){this._answerIds.set(t.aliasOf,t.template);let a=L(this,N,Ve).call(this,t.aliasOf.split(" "),!1,{activeTopic:"*",activeTopicWords:["*"],lastThatWords:[]});this._answerIds.set(t.aliasOf,a?L(this,N,sa).call(this,a.category):t.template)}return this._answerIds.get(t.aliasOf)},br=function(t){let a=[...new Set(t.map(ut).filter(Boolean))];if(!a.length)return{hit:null,related:[]};let n=3,r=a.map(f=>this._idf.get(f)??n),s=r.reduce((f,g)=>f+g,0),l=[];for(let f of this.categories){if(f.layer!=="custom"&&!f.requires.length||f.isCatchAll||f.that!=="*"||f.topic!=="*"||f.needsStar||!f.keywordIdeas.size||f.requires.length&&!L(this,N,na).call(this,f.requires))continue;let g=0,H=0,b=0;if(a.forEach((I,w)=>{f.keywordIdeas.has(I)?(g+=r[w],H++,w<30&&(b|=1<<w)):f.answerIdeas.has(I)&&(g+=r[w]*.35)}),!H)continue;let y=(f.keywordIdeas.size-H)/f.keywordIdeas.size;l.push({cat:f,coverage:g/s-.3*y,hitMask:b,id:L(this,N,sa).call(this,f)})}if(!l.length)return{hit:null,related:[]};l.sort((f,g)=>g.coverage-f.coverage||g.cat.score-f.cat.score);let i=[];for(let f of l)i.some(g=>g.id===f.id)||i.push(f);let[c,u]=i,d=i.filter(f=>f.coverage>=.3&&f.cat.selfMatching).slice(0,3).map(f=>({label:ls(f.cat.literals),query:f.cat.literals.join(" ").toLowerCase()})),o=f=>({category:f.cat,stars:[],thatStars:[],topicStars:[]});return u&&c.coverage>=.3&&u.coverage>=.3&&c.coverage+u.coverage>=.8&&!(c.hitMask&u.hitMask)?{hit:o(c),also:o(u),related:d}:c.coverage>=.55&&(!u||c.coverage-u.coverage>=.12)?{hit:o(c),related:d}:{hit:null,related:d}},Hr=function(t){let a=Pe(this.botProps.name||"",!1).split(" ").filter(Boolean),n=a.length;if(!n||t.length<n)return t;let r=a.every((l,i)=>t[i]===l),s=a.every((l,i)=>t[t.length-n+i]===l);return t.length===n?r?["HELLO"]:t:r?t.slice(n):s?t.slice(0,-n):t},Nr=function(t="",a=new Date){let n=a.getHours();this.vars.set("inputkind",as(t)),this.vars.set("justvaried",this._justVaried?"yes":""),this.vars.set("mood",xn(Pe(t,!1).split(" "))),this.vars.set("daypart",n>=5&&n<12?"morning":n>=12&&n<17?"afternoon":"evening"),this.vars.set("dayname",a.toLocaleDateString("en-US",{weekday:"long"})),this.vars.set("fallbackstreak",String(this.fallbackStreak)),this.vars.set("suggestions",this.quickChips.length?"yes":""),this.vars.set("personality",this.persona?this.persona.id:""),this.vars.set("callsyou",this.persona?this.persona.petName:"");for(let[r,s]of Object.entries({...this.xmlBotProps,...this.botProps}))this.vars.set(`bot_${r}`,String(s||this.xmlBotProps?.[r]||"").trim())},Rr=function(t,{isFallback:a,first:n,plans:r,sideEffects:s,style:l}){if(!this.persona||s.plain)return t;let i=n?n.category:null,c=r.some(d=>d.hit.category.that!=="*"||d.hit.category.topic!=="*"),u=a?"fallback":s.personaSaid?"says":c?"context":i&&(i.layer==="custom"||i.requires.length)?"answer":"chat";return xo(t,this.persona,{kind:u,gentle:this.vars.get("mood")==="negative"||!!(i&&i.firm),varied:!!(i&&i.varies),voicestyle:l,memory:this._personaMemory,rng:this.random})},ia=function(t,a,n,r){t.category.personaOff&&r&&(r.plain=!0);let s={input:a,stars:t.stars,thatStars:t.thatStars,topicStars:t.topicStars,depth:n,sideEffects:r};return L(this,N,Ee).call(this,t.category.template.children,s)},ao=function(t,a,n){if(a>22)return"";let r=this.resolve(t);return r?(n.answeredBy=r,r.kind==="fallback"&&!n.fellBack&&(n.fellBack=!0,this.fallbackStreak=(n.streakBefore||0)+1,this.vars.set("fallbackstreak",String(this.fallbackStreak)),n.related=r.related||[],this.vars.set("didyoumean",n.related.length?"yes":"")),L(this,N,ia).call(this,r,t,a,n)):""},Ee=function(t,a){let n="";for(let r of t||[])n+=L(this,N,oo).call(this,r,a);return n},oo=function(t,a){if(!t)return"";if(t.type==="text")return t.value;let n=t.tag,r=t.attrs||{};switch(n){case"star":{let s=Math.max(1,parseInt(r.index||"1",10))-1;return(a.stars[s]||"").toLowerCase().replace(/(\d) point (?=\d)/g,"$1.")}case"thatstar":{let s=Math.max(1,parseInt(r.index||"1",10))-1;return(a.thatStars[s]||"").toLowerCase()}case"topicstar":{let s=Math.max(1,parseInt(r.index||"1",10))-1;return(a.topicStars[s]||"").toLowerCase()}case"bot":{let s=(r.name||"").toLowerCase();return this.botProps[s]??this.xmlBotProps?.[s]??""}case"get":{let s=ya(L(this,N,ra).call(this,t,"name",a)),l=this.vars.get(s);return l!==void 0&&l!==""?l:r.default??""}case"set":{let s=ya(L(this,N,ra).call(this,t,"name",a)),l=L(this,N,Ee).call(this,L(this,N,Sa).call(this,t,["name"]),a).trim();return s&&this.vars.set(s,l),l}case"map":{let s=L(this,N,Ia).call(this,String(L(this,N,ra).call(this,t,"name",a)||"").toLowerCase());if(!s)return r.default??"";let l=Pe(L(this,N,Ee).call(this,L(this,N,Sa).call(this,t,["name"]),a),!1),i=Ar(l).find(c=>s.entries.has(c));return s.entries.get(l)??(i?s.entries.get(i):void 0)??r.default??""}case"calc":{let s=Ja(L(this,N,Ee).call(this,t.children,a));if(!s)return r.default??"";if(s.divideByZero)return"undefined";if(typeof s.value=="boolean")return String(s.value);let l=Vn(s.value,r.round);return a.sideEffects.calcValue=l,l}case"count":{let s=lo(Or(L(this,N,Ee).call(this,t.children,a)),0);if(!s)return"";let l=Array.from({length:Math.max(1,Math.min(30,Math.round(s.value)))},(i,c)=>c+1);return r.down==="true"&&l.reverse(),l.join(", ")}case"explode":return[...L(this,N,Ee).call(this,t.children,a).replace(/\s+/g,"")].join(r.sep??" ");case"daysuntil":{let s=new Date;if(s.setHours(0,0,0,0),r.weekday){let c=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"].indexOf(r.weekday.toLowerCase());return c<0?"":String((c-s.getDay()+7)%7)}let l=/^(\d{1,2})-(\d{1,2})$/.exec((r.date||L(this,N,Ee).call(this,t.children,a)).trim());if(!l)return"";let i=new Date(s.getFullYear(),Number(l[1])-1,Number(l[2]));return i<s&&i.setFullYear(s.getFullYear()+1),String(Math.round((i-s)/864e5))}case"fallback":{if(a.depth>20)return"";let s=a.sideEffects;s.fellBack||(s.fellBack=!0,this.fallbackStreak=(s.streakBefore||0)+1,this.vars.set("fallbackstreak",String(this.fallbackStreak)));let l=this.categories.find(c=>c.isCatchAll);if(!l)return"";let i={category:l,stars:[Pe(a.input,!1)],thatStars:[],topicStars:[]};return L(this,N,ia).call(this,i,a.input,a.depth+1,s)}case"think":return L(this,N,Ee).call(this,t.children,a),"";case"persona":{let s=this._personaSays.get(String(r.say||"").trim().toLowerCase());return s?(a.sideEffects&&(a.sideEffects.personaSaid=!0),L(this,N,oo).call(this,s,a)):L(this,N,Ee).call(this,t.children,a)}case"srai":{let s=L(this,N,Ee).call(this,t.children,a).trim();return s?L(this,N,ao).call(this,s,a.depth+1,a.sideEffects):""}case"try":{let s=L(this,N,Ee).call(this,t.children,a).trim();if(!s||a.depth>20)return"";let l=this.resolve(s);return!l||l.kind==="fallback"?"":(a.sideEffects.answeredBy=l,L(this,N,ia).call(this,l,s,a.depth+1,a.sideEffects))}case"sr":{let s=a.stars[0]||"";return s?L(this,N,ao).call(this,s,a.depth+1,a.sideEffects):""}case"random":{let s=(t.children||[]).filter(c=>c.type==="element"&&c.tag==="li");if(!s.length)return"";let l=this._randomMemory.get(t);if(!l||!l.left.length){let c=s.map((u,d)=>d);for(let u=c.length-1;u>0;u--){let d=Math.floor(this.random()*(u+1));[c[u],c[d]]=[c[d],c[u]]}l&&c.length>1&&c[0]===l.last&&c.push(c.shift()),l={left:c,last:l?l.last:-1},this._randomMemory.set(t,l)}let i=l.left.shift();return l.last=i,L(this,N,Ee).call(this,s[i].children,a).trim()}case"condition":{let s=ya(r.name),l=(this.vars.get(s)||"").trim().toLowerCase(),i=(u,d)=>d.trim()==="*"?u!=="":u===d.trim().toLowerCase();if(r.value!==void 0)return i(l,r.value)?L(this,N,Ee).call(this,t.children,a):"";let c=(t.children||[]).filter(u=>u.type==="element"&&u.tag==="li");for(let u of c){let d=u.attrs.name!==void 0?ya(u.attrs.name):s,o=(this.vars.get(d)||"").trim().toLowerCase(),f=L(this,N,ra).call(this,u,"value",a);if(f===void 0||i(o,f))return L(this,N,Ee).call(this,L(this,N,Sa).call(this,u,["value"]),a)}return""}case"uppercase":return L(this,N,Ee).call(this,t.children,a).toUpperCase();case"lowercase":return L(this,N,Ee).call(this,t.children,a).toLowerCase();case"formal":return L(this,N,Ee).call(this,t.children,a).replace(/\b\w/g,s=>s.toUpperCase());case"sentence":{let s=L(this,N,Ee).call(this,t.children,a).trim();return s?s[0].toUpperCase()+s.slice(1):""}case"person":case"person2":return Bn(L(this,N,Ee).call(this,t.children,a));case"date":{let s=new Date;if(r.offset&&s.setDate(s.getDate()+(parseInt(r.offset,10)||0)),!r.format)return s.toLocaleDateString(void 0,{weekday:"long",month:"long",day:"numeric",year:"numeric"});let l=c=>String(c).padStart(2,"0"),i={A:s.toLocaleDateString("en-US",{weekday:"long"}),B:s.toLocaleDateString("en-US",{month:"long"}),d:String(s.getDate()),Y:String(s.getFullYear()),H:l(s.getHours()),I:String(s.getHours()%12||12),M:l(s.getMinutes()),p:s.getHours()<12?"AM":"PM"};return r.format.replace(/%([ABdYHIMp])/g,(c,u)=>i[u])}case"time":return new Date().toLocaleTimeString(void 0,{hour:"numeric",minute:"2-digit"});case"size":return String(this.categories.length);case"version":return"bot.computer AIML 2.0";case"input":{if(r.index===void 0)return a.input;if(!/^[1-9]\d*$/.test(r.index))return r.default??"";let s=Number(r.index),{inputs:l,inputIndex:i}=a.sideEffects;if(s<=i+1)return l[i+1-s];s-=i+1;for(let c=this.history.length-1;c>=0;c--){let u=rr(this.history[c].user);if(s<=u.length)return u[u.length-s];s-=u.length}return r.default??""}case"that":{if(r.index===void 0)return this.lastBotThat;let s=/^([1-9]\d*)(?:\s*,\s*([1-9]\d*))?$/.exec(r.index),l=s&&this.history[this.history.length-Number(s[1])]?.bot;if(!l)return r.default??"";let i=or(l);return i[i.length-Number(s[2]||1)]??r.default??""}case"request":{let s=Math.max(1,parseInt(r.index||"1",10));return this.history[this.history.length-s]?.user??r.default??""}case"response":{let s=Math.max(1,parseInt(r.index||"1",10));return this.history[this.history.length-s]?.bot??r.default??""}case"br":return`
`;case"showcase":return!a.sideEffects.showcase&&!a.sideEffects.tour&&$t(r.target)&&(a.sideEffects.showcase=r.target),"";case"tour":{if(a.sideEffects.showcase||a.sideEffects.tour)return"";let s=Fa(t);if(s.length){let l=a.sideEffects.tour=[];for(let i of s){let c=L(this,N,Ee).call(this,i.children,a).replace(/\s+/g," ").trim();l.push({target:i.attrs.target,text:c})}}return""}case"stop":return"";case"emote":case"gesture":{let s=L(this,N,Ee).call(this,t.children,a).trim().toLowerCase(),l=s==="happy"?"smile":Xa(s);return l?` [${l}] `:""}case"reply":case"button":case"chip":case"suggest":{let s="",l="",i=(t.children||[]).find(u=>u.type==="element"&&u.tag==="text"),c=(t.children||[]).find(u=>u.type==="element"&&u.tag==="postback");return i?(s=L(this,N,Ee).call(this,i.children,a).trim(),l=c?L(this,N,Ee).call(this,c.children,a).trim():s):(s=L(this,N,Ee).call(this,t.children,a).trim(),l=r.postback||s),s&&a.sideEffects.chips.push({label:s,query:l}),""}case"oob":case"chips":return L(this,N,Ee).call(this,t.children,a),"";default:return L(this,N,Ee).call(this,t.children,a)}};var wr=[{key:"about",label:"What you do",placeholder:"We roast coffee by hand and deliver it across the country.",long:!0},{key:"hours",label:"Opening hours",placeholder:"Monday to Friday, 9am to 5pm"},{key:"email",label:"Email",placeholder:"hello@example.com"},{key:"phone",label:"Phone",placeholder:"+61 400 123 456"},{key:"address",label:"Address",placeholder:"12 King Street, Sydney"},{key:"pricing",label:"Pricing",placeholder:"Plans start at nine dollars a month, with a free trial.",long:!0}];var ms=`
  <set name="stage_request">can you, could you, would you, can you please, could you please, would you please, please, first</set>
  <set name="silent_move">walk, dance, stretch, squat, wave, smile, wink, nod, shrug, bow, blink</set>
  <map name="stage_move">
    walk: [walk] I'll take a little turn around the stage.
    walk around: [walk] Watch me take a turn around the stage.
    take a walk: [walk] I'll take a little turn around the stage.
    dance: [dance] One, two, step together. Back the other way!
    do a dance: [dance] One, two, step together. Back the other way!
    wave: [wave] A big hello from my corner of the screen!
    stretch: [stretch] Reach up on one side, then the other.
    squat: [squat] Down we go, and back up again!
    bow: [bow] Here's a bow for the audience.
    take a bow: [bow] Thank you for watching, everyone.
    wink: [wink] Did you catch that?
    smile: [smile] This one's for you!
    nod: [nod] Yes, I'm following along.
    shrug: [shrug] Up go my shoulders.
    thumbs up: [thumbsup] You've got it!
    blink: [blink] Just a blink of an eye.
    tilt your head: [tilt] A different angle, just like that.
    shake your head: [shake] No, no, no.
    look left: [lookleft] I'm looking to my left.
    look right: [lookright] Now I'm looking to my right.
    look up: [lookup] My eyes are on the ceiling.
    look down: [lookdown] I'm looking down at the floor.
  </map>
  <category persona="off">
    <pattern>WHAT MOVES CAN YOU DO | WHAT MOVEMENTS CAN YOU DO | WHAT GESTURES CAN YOU DO | HOW CAN YOU MOVE | WHAT ROUTINES DO YOU KNOW | SHOW ME THE MOVES | MOVEMENT MENU | SHOW ME A ROUTINE</pattern>
    <template>I can walk, dance, stretch, squat, and gesture. Choose a routine, or put two moves together, like \u201Cwalk then wave\u201D.
      <reply>Walk then wave</reply><reply>Show me a warm-up</reply><reply>Do a dance routine</reply><reply>Greet the audience</reply><reply>Wave without speaking</reply>
    </template>
  </category>
  <category persona="off">
    <pattern><set>stage_move</set> | CAN YOU <set>stage_move</set> | COULD YOU <set>stage_move</set> | WOULD YOU <set>stage_move</set> | <set>stage_move</set> FOR ME | PLEASE <set>stage_move</set> | CAN YOU PLEASE <set>stage_move</set> | SHOW ME HOW YOU <set>stage_move</set></pattern>
    <template><think><set name="laststagecue"><star/></set></think><map name="stage_move"><star/></map>
      <reply>Repeat that move</reply><reply>What moves can you do?</reply>
    </template>
  </category>
  <category persona="off">
    <pattern><set>stage_move</set> THEN <set>stage_move</set> | <set>stage_move</set> AND THEN <set>stage_move</set> | <set>stage_move</set> AND <set>stage_move</set></pattern>
    <template><think><set name="laststagecue"><star/> then <star index="2"/></set></think>
      <map name="stage_move"><star/></map> [pause=500ms] <map name="stage_move"><star index="2"/></map>
      <reply>Repeat those moves</reply><reply>Stop moving</reply><reply>What moves can you do?</reply>
    </template>
  </category>
  <category persona="off">
    <pattern><set>stage_request</set> <set>stage_move</set> THEN <set>stage_move</set> | <set>stage_request</set> <set>stage_move</set> AND THEN <set>stage_move</set> | <set>stage_request</set> <set>stage_move</set> AND <set>stage_move</set></pattern>
    <template><srai><star index="2"/> then <star index="3"/></srai></template>
  </category>
  <category persona="off">
    <pattern>SILENTLY <set>silent_move</set> | <set>silent_move</set> WITHOUT SPEAKING | <set>silent_move</set> WITHOUT TALKING | JUST <set>silent_move</set> NO WORDS</pattern>
    <template><think><set name="laststagecue">silently <star/></set></think><gesture><star/></gesture><reply>Repeat that move</reply><reply>What moves can you do?</reply></template>
  </category>
  <category persona="off">
    <pattern>SILENTLY <set>silent_move</set> THEN <set>silent_move</set> | <set>silent_move</set> THEN <set>silent_move</set> WITHOUT SPEAKING</pattern>
    <template><think><set name="laststagecue">silently <star/> then <star index="2"/></set></think><gesture><star/></gesture> [pause=1200ms] <gesture><star index="2"/></gesture>
      <reply>Repeat those moves</reply><reply>Stop moving</reply><reply>What moves can you do?</reply>
    </template>
  </category>
  <category persona="off">
    <pattern>SHOW ME A WARM UP | DO A WARM UP | WARM UP | WARMUP | WARM UP ROUTINE | DO A WARM UP ROUTINE</pattern>
    <template><think><set name="laststagecue">warm up</set></think>
      [stretch] Reach both arms up and take a moment at the top. [pause=400ms] [squat] Now bend your knees, hold for a beat, and come back up. [thumbsup] That's the warm-up!
      <reply>Repeat the routine</reply><reply>Do a dance routine</reply><reply>Stop moving</reply>
    </template>
  </category>
  <category persona="off">
    <pattern>DO A DANCE ROUTINE | DANCE ROUTINE | SHOW ME A DANCE ROUTINE | PUT ON A DANCE SHOW | DO A LITTLE DANCE</pattern>
    <template><think><set name="laststagecue">dance routine</set></think>
      [dance] Step to the side, swing your arms, and back the other way. [pause=350ms] [wave] A wave for everyone watching. [bow] And take a bow!
      <reply>Repeat the routine</reply><reply>Greet the audience</reply><reply>Stop moving</reply>
    </template>
  </category>
  <category persona="off">
    <pattern>GREET THE AUDIENCE | WELCOME THE AUDIENCE | MAKE AN ENTRANCE | SHOW ME YOUR ENTRANCE</pattern>
    <template><think><set name="laststagecue">greet the audience</set></think>
      [walk] Here I come, right around to the front of the stage. [wave] Hello, everyone! [smile] It's good to see you.
      <reply>Repeat the routine</reply><reply>Show me a warm-up</reply><reply>Stop moving</reply>
    </template>
  </category>
  <category persona="off">
    <pattern>REPEAT THAT MOVE | REPEAT THOSE MOVES | REPEAT THE ROUTINE | DO THAT ROUTINE AGAIN | DO THE SAME MOVE AGAIN</pattern>
    <template><condition name="laststagecue"><li value="*"><srai><get name="laststagecue"/></srai></li><li><srai>WHAT MOVES CAN YOU DO</srai></li></condition></template>
  </category>
  <category persona="off">
    <pattern>STOP MOVING | STOP DANCING | STOP WALKING | STOP THE ROUTINE | CANCEL THE ROUTINE | STOP THE GESTURE | BACK TO YOUR RESTING POSE</pattern>
    <template>[rest] Okay, I've stopped.<reply>Repeat the routine</reply><reply>What moves can you do?</reply></template>
  </category>
  <category><pattern>GO FOR A WALK | CAN YOU MOVE | WALK ACROSS THE STAGE</pattern><template><srai>WALK</srai></template></category>
  <category><pattern>SHOW ME YOUR MOVES | BUST A MOVE</pattern><template><srai>DANCE</srai></template></category>
  <category><pattern>DO A STRETCH | STRETCH YOUR ARMS</pattern><template><srai>STRETCH</srai></template></category>
  <category><pattern>DO A SQUAT | BEND YOUR KNEES</pattern><template><srai>SQUAT</srai></template></category>
  <category><pattern>WAVE AT ME | WAVE TO ME | WAVE HELLO | GIVE ME A WAVE | CAN YOU WAVE AT ME</pattern><template><srai>WAVE</srai></template></category>
  <category><pattern>GIVE ME A THUMBS UP | THUMBS UP PLEASE</pattern><template><srai>THUMBS UP</srai></template></category>
  <category><pattern>WINK AT ME</pattern><template><srai>WINK</srai></template></category>
  <category><pattern>GIVE ME A SMILE</pattern><template><srai>SMILE</srai></template></category>
  <category><pattern>NOD YOUR HEAD</pattern><template><srai>NOD</srai></template></category>
  <category><pattern>SAY NO</pattern><template><srai>SHAKE YOUR HEAD</srai></template></category>
`;var co=Es();function Es(){return`<?xml version="1.0" encoding="UTF-8"?>
<aiml version="2.0">
  <!--
    bot.computer base brain: everyday conversation that sits underneath your own rules.

    Your AIML always wins when both could answer. To give the bot its own voice, define any of
    these in your document and the base version steps aside:
      HELLO, HOW ARE YOU, WHO ARE YOU, WHAT CAN YOU DO, THANKS #, BYE, # JOKE #, # SING #, *

    Avatar actions such as [wave] [wink] [nod] [smile] [think] [surprised] [shake] [shrug] can be
    written anywhere in an answer; they fire when the speech reaches that point. Sounds the voice
    makes, such as [laugh] [chuckle] [sigh] [gasp] [hmm] [yawn] [aww] [phew], are heard as well:
    the voice performs them and the face acts them out.

    Rules marked late="true" are open-ended ("I LIKE *"). They only answer once nothing more
    specific has, so they never get in the way of a rule about your site.
  -->

  <!-- ============================== Word lists and lookup tables ==============================
       A pattern asks for "any one of these" with <set>name</set>; a template looks a value up
       with <map name="...">key</map>. Define your own the same way in your document. -->
  <set name="color">red, orange, yellow, green, blue, purple, violet, pink, brown, black, white, grey, gray, gold, silver, teal, turquoise, navy, maroon, beige, cyan, magenta, lime, indigo, lavender, crimson</set>
  <set name="animal">dog, cat, bird, fish, goldfish, horse, pony, rabbit, bunny, hamster, guinea pig, turtle, tortoise, snake, lizard, parrot, budgie, puppy, kitten, mouse, rat, ferret, chicken, duck, cow, pig, sheep, goat, frog, hedgehog, gecko, canary, cockatiel</set>
  <set name="job">teacher, student, nurse, doctor, engineer, developer, programmer, designer, artist, writer, chef, cook, driver, lawyer, accountant, manager, farmer, musician, photographer, scientist, mechanic, electrician, plumber, builder, carpenter, pilot, police officer, firefighter, salesperson, waiter, waitress, barista, hairdresser, dentist, vet, pharmacist, journalist, architect, consultant, receptionist, cleaner, gardener, soldier, actor, singer, dancer, athlete, coach, librarian, baker, banker, analyst, researcher, professor, lecturer, paramedic, carer, therapist, psychologist, marketer, entrepreneur, freelancer, software engineer, web developer, truck driver</set>
  <set name="riddleanswer">clock, watch, egg, towel, sponge, bottle, comb, map, candle, piano, keyboard, stamp, needle, echo</set>
  <set name="quizanswer">mars, pacific, seven, 7, eight, 8, cheetah, jupiter, giraffe, zero, 0, carbon dioxide, co2, six, 6, blue whale, whale, mercury, everest, mount everest</set>
  <set name="unit_km">km, kilometer, kilometre</set>
  <set name="unit_mile">mile</set>
  <set name="unit_kg">kg, kilo, kilogram, kilogramme</set>
  <set name="unit_lb">lb, pound</set>
  <set name="unit_c">celsius, centigrade</set>
  <set name="unit_f">fahrenheit</set>
  <set name="weekday">monday, tuesday, wednesday, thursday, friday, saturday, sunday</set>
  <set name="period">day, morning, afternoon, evening, night, week, weekend, shift, today</set>
  <set name="family">daughter, son, kid, child, children, wife, husband, partner, boyfriend, girlfriend, mum, mom, mother, dad, father, brother, sister, friend, best friend, mate, boss, colleague, coworker, neighbour, neighbor, grandma, grandpa, grandmother, grandfather, nan, aunt, uncle, cousin, baby, family, parents, teacher, flatmate, roommate</set>
  <set name="language">spanish, french, german, italian, portuguese, dutch, russian, chinese, mandarin, cantonese, japanese, korean, arabic, hindi, greek, turkish, polish, swedish, vietnamese, thai, indonesian, hebrew, latin</set>
  <set name="praise">nice, kind, sweet, smart, clever, funny, cute, pretty, beautiful, awesome, great, cool, amazing, helpful, lovely, adorable, wonderful, brilliant, wise, friendly, interesting, fun, good, the best, a good listener, good company, a legend, impressive, charming, delightful, hilarious, polite, cheerful, thoughtful, perfect, fantastic, excellent, handsome, gorgeous, good at this</set>
  <set name="insult">stupid, dumb, useless, annoying, an idiot, idiot, terrible, the worst, rude, ugly, bad, awful, lame, slow, broken, wrong, pathetic, rubbish, garbage, trash, horrible, a waste of time, not helpful, not helping, bad at this, no help, unhelpful</set>

  <map name="capital">
    france: Paris
    germany: Berlin
    italy: Rome
    spain: Madrid
    portugal: Lisbon
    united kingdom: London
    britain: London
    england: London
    scotland: Edinburgh
    wales: Cardiff
    ireland: Dublin
    netherlands: Amsterdam
    belgium: Brussels
    switzerland: Bern
    austria: Vienna
    sweden: Stockholm
    norway: Oslo
    denmark: Copenhagen
    finland: Helsinki
    iceland: Reykjavik
    poland: Warsaw
    hungary: Budapest
    czech republic: Prague
    czechia: Prague
    romania: Bucharest
    croatia: Zagreb
    greece: Athens
    turkey: Ankara
    russia: Moscow
    ukraine: Kyiv
    egypt: Cairo
    kenya: Nairobi
    nigeria: Abuja
    morocco: Rabat
    saudi arabia: Riyadh
    iran: Tehran
    iraq: Baghdad
    india: New Delhi
    pakistan: Islamabad
    bangladesh: Dhaka
    nepal: Kathmandu
    china: Beijing
    japan: Tokyo
    south korea: Seoul
    thailand: Bangkok
    vietnam: Hanoi
    malaysia: Kuala Lumpur
    singapore: Singapore
    philippines: Manila
    australia: Canberra
    new zealand: Wellington
    canada: Ottawa
    united states: Washington, D.C.
    america: Washington, D.C.
    mexico: Mexico City
    cuba: Havana
    brazil: Brasilia
    argentina: Buenos Aires
    chile: Santiago
    peru: Lima
    colombia: Bogota
  </map>
  <map name="animalsound">
    dog: Woof!
    cat: Meow!
    cow: Moo!
    pig: Oink!
    sheep: Baa!
    duck: Quack!
    horse: Neigh!
    lion: Roar!
    frog: Ribbit!
    owl: Hoot hoot!
    rooster: Cock-a-doodle-doo!
    chicken: Cluck cluck!
    bee: Buzz!
    snake: Hiss!
    mouse: Squeak!
    donkey: Hee-haw!
    wolf: Awoo!
    bird: Tweet tweet!
    fox: Ring-ding-ding? Nobody is quite sure.
  </map>
  <map name="opposite">
    hot: cold
    cold: hot
    big: small
    small: big
    up: down
    down: up
    left: right
    right: left
    fast: slow
    slow: fast
    happy: sad
    sad: happy
    good: bad
    bad: good
    light: dark
    dark: light
    day: night
    night: day
    open: closed
    closed: open
    wet: dry
    dry: wet
    tall: short
    short: tall
    young: old
    old: young
    early: late
    late: early
    in: out
    out: in
    yes: no
    no: yes
    love: hate
    hard: soft
    soft: hard
    full: empty
    empty: full
    black: white
    white: black
    on: off
    off: on
    rich: poor
    poor: rich
    true: false
    false: true
    loud: quiet
    quiet: loud
    first: last
    last: first
    north: south
    south: north
    east: west
    west: east
    win: lose
    lose: win
  </map>
  <map name="colorof">
    sky: blue
    sea: blue
    ocean: blue
    grass: green
    leaf: green
    frog: green
    sun: yellow
    banana: yellow
    lemon: yellow
    orange: orange
    carrot: orange
    pumpkin: orange
    apple: red, though some are green
    strawberry: red
    tomato: red
    rose: red, most famously
    blood: red
    fire truck: red
    snow: white
    milk: white
    cloud: white
    coal: black
    chocolate: brown
    elephant: grey
    flamingo: pink
    panda: black and white
    zebra: black and white
    grape: purple or green
    blueberry: blue
    moon: a pale grey
  </map>
  <map name="soundtag">
    laugh: [laugh] Ha! That felt good.
    chuckle: [chuckle] A quiet one, just for you.
    giggle: [giggle] Sorry, that tickled.
    belly laugh: [guffaw] Oh dear. I needed that.
    guffaw: [guffaw] Oh dear. I needed that.
    cackle: [cackle] Too much?
    snicker: [snicker] You didn't hear that.
    evil laugh: [evil] I've always wanted to do that.
    nervous laugh: [nervous] Is everything all right?
    sigh: [sigh] There. That's better.
    yawn: [yawn] Excuse me! Is it late?
    gasp: [gasp] You startled me!
    cough: [cough] [cough] Pardon me.
    clear your throat: [ahem] Much better.
    ahem: [ahem] Much better.
    hiccup: [hiccup] Oh! [hiccup] Excuse me.
    sneeze: [sneeze] Excuse me! Something tickled my nose.
    snore: [snore] Oh! [gasp] Was I asleep?
    whistle: [whistle] Not bad for someone without lungs.
    hum: [hum] That's my thinking tune.
    scream: [scream] Phew. I hope the neighbours didn't hear that.
    cry: [sob] Just acting. I'm quite all right.
    sob: [sob] Just acting. I'm quite all right.
    groan: [groan] That one came from the heart.
    growl: [grr] Fierce, wasn't it?
    raspberry: [raspberry] Very mature of me, I know.
    blow a raspberry: [raspberry] Very mature of me, I know.
    shiver: [brr] Chilly in here.
    sniff: [sniff] Is something baking?
    pant: [pant] I haven't run anywhere, I promise.
    shush: [shh] Quiet as a mouse.
    tut: [tsk] Tut tut.
    whimper: [whimper] Poor me.
    wolf whistle: [fweet] Looking sharp!
    ho ho ho: [hoho] Merry everything!
  </map>
  <map name="holiday">
    christmas: 12-25
    christmas day: 12-25
    xmas: 12-25
    new year: 01-01
    new years: 01-01
    new years day: 01-01
    the new year: 01-01
    halloween: 10-31
    valentines day: 02-14
    valentine s day: 02-14
    valentines: 02-14
  </map>

  <!-- ============================== Greetings ============================== -->
  <category>
    <pattern>HELLO</pattern>
    <template>
      <persona say="hello"><condition name="username">
        <li value="*"><random>
          <li>[wave] Hi again, <get name="username"/>! What can I do for you?</li>
          <li>[smile] Hello, <get name="username"/>! Good <get name="daypart"/>. How can I help?</li>
        </random></li>
        <li><random>
          <li>[wave] Hi there! I'm <bot name="name"/>. How can I help you today?</li>
          <li>[wave] Hello! Good <get name="daypart"/> to you. What can I do for you?</li>
          <li>[smile] Hey! Nice to see you. What would you like to know?</li>
        </random></li>
      </condition></persona>
    </template>
  </category>
  <category>
    <pattern>HI | HEY | HOWDY | GREETINGS | YO | HELLO THERE | HI THERE | HEY THERE | GOOD DAY | G DAY | HELLO HELLO | HI HI | HIYA | HEY HEY | ALOHA | HOLA | BONJOUR</pattern>
    <template><srai>HELLO</srai></template>
  </category>
  <category>
    <pattern>GOOD MORNING | GOOD MORNING # | MORNING</pattern>
    <template>[smile] Good morning! How can I help you today?</template>
  </category>
  <category>
    <pattern>GOOD AFTERNOON | GOOD AFTERNOON #</pattern>
    <template>[smile] Good afternoon! What can I do for you?</template>
  </category>
  <category>
    <pattern>GOOD EVENING | GOOD EVENING #</pattern>
    <template>[smile] Good evening! How can I help?</template>
  </category>
  <!-- "Hi, how much is it?" greets briefly, then answers the rest. -->
  <category>
    <pattern>HELLO * | HI * | HEY *</pattern>
    <template>[wave] <random><li>Hi!</li><li>Hello!</li><li>Hey!</li></random> <srai><star/></srai></template>
  </category>
  <category>
    <pattern>NICE TO MEET YOU # | PLEASED TO MEET YOU # | GOOD TO MEET YOU # | LOVELY TO MEET YOU # | NICE MEETING YOU # | GLAD TO MEET YOU #</pattern>
    <template>[smile] Nice to meet you too<condition name="username"><li value="*">, <get name="username"/></li></condition>!</template>
  </category>
  <category>
    <pattern>AND YOU | WHAT ABOUT YOU | HOW ABOUT YOU | AND YOURSELF | YOURSELF | AND HOW ARE YOU | HOW ABOUT YOURSELF</pattern>
    <template><srai>HOW ARE YOU</srai></template>
  </category>
  <category>
    <pattern>YOU TOO | SAME TO YOU | AND YOU TOO | BACK AT YOU | RIGHT BACK AT YOU | YOU AS WELL | AND TO YOU</pattern>
    <template>[smile] Thank you!</template>
  </category>
  <category>
    <pattern>CAN WE CHAT # | CAN WE TALK # | LET US CHAT # | LET US TALK # | I WANT TO CHAT # | I WANT TO TALK # | TALK TO ME # | CHAT WITH ME # | CAN I TALK TO YOU # | I JUST WANT TO TALK # | I NEED SOMEONE TO TALK TO # | KEEP ME COMPANY # | CAN YOU TALK # | DO YOU WANT TO CHAT # | DO YOU WANT TO TALK #</pattern>
    <template>I'd like that. [smile] What's on your mind?</template>
  </category>
  <category>
    <pattern>ARE YOU THERE | ANYONE THERE | IS ANYONE THERE | ANYBODY THERE | ARE YOU STILL THERE | ANYONE HOME | HELLO ANYONE | YOU THERE | STILL THERE | YOU STILL THERE | ARE YOU HERE | ARE YOU AROUND | ARE YOU AWAKE | ARE YOU ONLINE</pattern>
    <template>[wave] I'm right here! How can I help?</template>
  </category>
  <category>
    <pattern>I AM BACK | I AM BACK #</pattern>
    <template>[wave] Welcome back! Where were we?</template>
  </category>
  <category>
    <pattern>TEST | TESTING | TESTING # | IS THIS WORKING | IS THIS THING ON | DOES THIS WORK</pattern>
    <template>[nod] Loud and clear!</template>
  </category>
  <category>
    <pattern>JUST LOOKING | JUST BROWSING | I AM JUST LOOKING # | I AM JUST BROWSING # | ONLY LOOKING | LOOKING AROUND | JUST LOOKING AROUND | JUST HAVING A LOOK</pattern>
    <template>[smile] Enjoy! I'm here if a question comes up.</template>
  </category>

  <!-- ============================== How are you ============================== -->
  <category>
    <pattern>HOW ARE YOU</pattern>
    <template>
      <persona say="howareyou"><random>
        <li>[smile] I'm doing great, thanks for asking!</li>
        <li>All good on my side of the screen. [smile]</li>
        <li>[smile] Pretty well, thank you!</li>
      </random></persona> How about you?
    </template>
  </category>
  <category>
    <pattern>HOW ARE YOU * | HOW IS IT GOING | HOW IS IT GOING # | HOW ARE THINGS | HOW ARE THINGS # | HOW DO YOU DO | HOW HAVE YOU BEEN | WHAT IS UP | WHAT IS UP # | HOW IS YOUR DAY | HOW IS YOUR DAY # | ARE YOU OK | YOU OK | HOW ARE YOU FEELING | HOW YOU DOING | HOW IS LIFE | HOW IS EVERYTHING | HOW GOES IT | YOU GOOD | ARE YOU WELL | ARE YOU ALRIGHT | YOU ALRIGHT</pattern>
    <template><srai>HOW ARE YOU</srai></template>
  </category>
  <category>
    <pattern># NOT GOOD # | # NOT GREAT # | # NOT WELL # | # NOT SO GOOD # | # BAD # | # TERRIBLE # | # AWFUL # | # TIRED # | # SAD # | # STRESSED # | # SICK # | # ROUGH # | # EXHAUSTED # | # MEH #</pattern>
    <that>HOW ABOUT YOU</that>
    <template>[sad] I'm sorry to hear that. I hope your day gets better. [reset] Is there something I can help with?</template>
  </category>
  <category>
    <pattern># GOOD # | # GREAT # | # FINE # | # WELL # | # OK # | # NOT BAD # | # AWESOME # | # WONDERFUL # | # HAPPY # | # EXCELLENT # | # AMAZING # | # FANTASTIC # | # SAME # | # ME TOO # | # NOT TOO BAD # | # CAN NOT COMPLAIN # | # CANNOT COMPLAIN #</pattern>
    <that>HOW ABOUT YOU</that>
    <template>[smile] Glad to hear it! What can I help you with?</template>
  </category>
  <category>
    <pattern>DOING OK # | DOING GOOD # | DOING WELL # | DOING FINE # | DOING GREAT # | NOT BAD # | NOT TOO BAD # | CANNOT COMPLAIN # | ALL GOOD HERE # | PRETTY GOOD # | GOING WELL # | GOING GOOD # | GOING OK # | I AM ALRIGHT # | CAN NOT COMPLAIN # | GOOD THANKS # | FINE THANKS # | GREAT THANKS # | OK THANKS #</pattern>
    <template>[smile] Glad to hear it!</template>
  </category>
  <category>
    <pattern>I HOPE YOU ARE HAVING A <set>praise</set> <set>period</set> # | HOPE YOU ARE HAVING A <set>praise</set> <set>period</set> # | HOPE YOU ARE WELL # | I HOPE YOU ARE WELL # | HOPE YOU ARE DOING WELL # | I HOPE YOU ARE DOING WELL # | HOPE YOU ARE GOOD # | HAVE A <set>praise</set> <set>period</set> #</pattern>
    <template>[smile] Thank you! I hope yours is going well too.</template>
  </category>
  <category>
    <pattern>HOW IS YOUR <set>period</set> # | HOW WAS YOUR <set>period</set> # | HOW HAS YOUR <set>period</set> BEEN # | HOW IS YOUR <set>period</set> GOING # | HAVING A GOOD <set>period</set> # | ARE YOU HAVING A GOOD <set>period</set> # | HOW WAS YOUR DAY # | HOW WAS YOUR WEEKEND # | HOW WAS YOUR NIGHT # | HOW WAS YOUR WEEK # | DID YOU SLEEP WELL # | WHAT DID YOU DO TODAY # | WHAT DID YOU DO YESTERDAY # | WHAT DID YOU DO ON THE WEEKEND # | HAVE YOU BEEN BUSY #</pattern>
    <template>
      <random>
        <li>Lovely, thanks! [smile] I met some interesting visitors and practised my waves. [wave] How about you?</li>
        <li>Busy in the best way: lots of questions, lots of chats. [smile] How about you?</li>
      </random>
    </template>
  </category>

  <!-- ============================== How the visitor feels ============================== -->
  <!-- "I am so tired", "I feel a bit sad": take the intensifier off and look again. -->
  <category>
    <pattern>I AM SO * | I AM VERY * | I AM REALLY * | I AM A BIT * | I AM A LITTLE * | I AM KIND OF * | I AM PRETTY * | I AM QUITE * | I AM SUPER * | I AM EXTREMELY * | I AM FEELING * | I FEEL * | I AM GETTING * | I AM STARTING TO FEEL * | I AM STILL * | I AM JUST SO * | I AM ALWAYS * | BIT * | A BIT * | FEELING * | FEELING A BIT * | KIND OF * | A LITTLE *</pattern>
    <template><srai>I AM <star/></srai></template>
  </category>
  <!-- These come before everything else: a simple companion must never joke its way past them. -->
  <category firm="true">
    <pattern># KILL MYSELF # | # WANT TO DIE # | # END MY LIFE # | # SUICIDE # | # SUICIDAL # | # HURT MYSELF # | # HARM MYSELF # | # SELF HARM # | # DO NOT WANT TO LIVE # | # NO REASON TO LIVE # | # BETTER OFF DEAD #</pattern>
    <template>[sad] I'm really sorry you're feeling this way. [reset] I'm only a simple website companion, so I can't give you the help you deserve. Please talk to someone you trust, or contact a local crisis line or emergency services right now. You matter.</template>
  </category>
  <category>
    <pattern>I AM SAD # | I AM UPSET # | I AM DEPRESSED # | I AM LONELY # | I AM NOT OK # | I AM HAVING A BAD DAY # | I AM DOWN # | I AM UNHAPPY # | I AM MISERABLE # | I AM HEARTBROKEN # | I AM CRYING # | I WANT TO CRY #</pattern>
    <template>[sad] I'm sorry you're feeling that way. [reset] I'm only a website companion, but I'm happy to keep you company for a bit. Do you want to tell me about it?</template>
  </category>
  <category>
    <pattern>I HAD A BAD DAY # | I HAD A ROUGH DAY # | I HAD A TERRIBLE DAY # | I HAD AN AWFUL DAY # | I HAD A HARD DAY # | I HAD A LONG DAY # | TODAY WAS BAD # | TODAY WAS AWFUL # | TODAY WAS HARD # | IT HAS BEEN A LONG DAY # | BAD DAY # | ROUGH DAY # | LONG DAY #</pattern>
    <template>[sad] [sigh] That sounds rough. I'm sorry. [reset] Would a joke help, or would you rather just talk?<reply>Tell me a joke</reply><reply>Tell me a fun fact</reply></template>
  </category>
  <category>
    <pattern>I HAD A GOOD DAY # | I HAD A GREAT DAY # | I HAD AN AMAZING DAY # | I HAD A LOVELY DAY # | TODAY WAS GOOD # | TODAY WAS GREAT # | TODAY WAS AMAZING # | GOOD DAY TODAY # | I AM HAVING A GOOD DAY # | I AM HAVING A GREAT DAY #</pattern>
    <template>[smile] I love hearing that! What was the best part?</template>
  </category>
  <category>
    <pattern>I AM STRESSED # | I AM STRESSED OUT # | I AM OVERWHELMED # | I AM ANXIOUS # | I AM NERVOUS # | I AM WORRIED # | I AM SCARED # | I AM AFRAID # | I AM PANICKING # | I AM UNDER PRESSURE # | I AM FREAKING OUT #</pattern>
    <template>[nod] That's a lot to carry. Try one slow breath in, [inhale] and a longer one out. [exhale] [smile] You've got this, one step at a time.</template>
  </category>
  <category>
    <pattern>I AM TIRED # | I AM EXHAUSTED # | I AM SLEEPY # | I AM WORN OUT # | I AM KNACKERED # | I AM SHATTERED # | I NEED A NAP # | I NEED SLEEP # | I NEED COFFEE #</pattern>
    <template>[yawn] Oh, now you've set me off. [smile] That sounds like a long day. I'll keep my answers short, then.</template>
  </category>
  <category>
    <pattern>I CANNOT SLEEP # | I COULD NOT SLEEP # | I AM AWAKE # | I AM STILL AWAKE #</pattern>
    <template>[nod] Those nights are the worst. I'm awake too, as it happens. [smile] Want a quiet chat, or a very boring fact?</template>
  </category>
  <category>
    <pattern>I AM SICK # | I AM ILL # | I AM UNWELL # | I AM NOT FEELING WELL # | I DO NOT FEEL WELL # | I AM NOT WELL # | I HAVE A COLD # | I HAVE THE FLU # | I HAVE A HEADACHE # | I HAVE A FEVER # | I AM IN PAIN #</pattern>
    <template>[sad] Oh no, I'm sorry. [reset] Rest up and take care of yourself. I hope you feel better soon.</template>
  </category>
  <category>
    <pattern>I AM BORED # | I AM SO BORED # | THIS IS BORING # | BORING | I HAVE NOTHING TO DO # | ENTERTAIN ME | AMUSE ME</pattern>
    <template>[think] Let's fix that! I can tell a joke, ask a riddle, quiz you, or play a quick game. Your pick!<reply>Tell me a joke</reply><reply>Ask me a riddle</reply><reply>Trivia question</reply><reply>Rock paper scissors</reply></template>
  </category>
  <category>
    <pattern>I AM HAPPY # | I AM EXCITED # | I AM GREAT # | I AM GOOD # | I AM FINE # | I AM DOING WELL # | I AM DOING GOOD # | I AM DOING GREAT # | I AM OK # | I AM WELL # | I AM THRILLED # | I AM DELIGHTED # | I AM OVER THE MOON # | I AM IN A GOOD MOOD #</pattern>
    <template>[smile] That's lovely to hear!</template>
  </category>
  <category>
    <pattern>I AM IN LOVE # | I HAVE A CRUSH # | I MET SOMEONE #</pattern>
    <template>[aww] How wonderful! [smile] I hope they know how lucky they are.</template>
  </category>
  <category>
    <pattern>I AM HUNGRY # | I AM STARVING # | I AM PECKISH # | I NEED FOOD # | I WANT FOOD #</pattern>
    <template>[mm] Then it's snack time! [smile] I'd join you, but I run on electricity. What are you in the mood for?</template>
  </category>
  <category>
    <pattern>I AM THIRSTY # | I NEED A DRINK #</pattern>
    <template>[nod] Go and get a glass of water. I'll wait right here.</template>
  </category>
  <category>
    <pattern>I AM COLD # | I AM FREEZING # | IT IS COLD # | IT IS FREEZING # | SO COLD #</pattern>
    <template>[brr] I can almost feel it from here. Wrap up warm!</template>
  </category>
  <category>
    <pattern>I AM HOT # | I AM BOILING # | I AM SWEATING # | IT IS HOT # | IT IS BOILING # | SO HOT #</pattern>
    <template>[phew] It's always a steady room temperature in here. I hope you cool down soon!</template>
  </category>
  <category>
    <pattern>I AM ANGRY # | I AM MAD # | I AM FRUSTRATED # | I AM ANNOYED # | I AM FURIOUS # | I AM FED UP # | I AM IRRITATED #</pattern>
    <template>[nod] That sounds frustrating. Tell me what you need and I'll do my best to help.</template>
  </category>
  <category>
    <pattern>I AM CONFUSED # | I AM LOST # | I DO NOT UNDERSTAND # | I DO NOT GET IT # | WHAT DO YOU MEAN # | THAT MAKES NO SENSE # | THAT DOES NOT MAKE SENSE # | YOU ARE NOT MAKING SENSE # | I AM NOT FOLLOWING #</pattern>
    <template>Sorry about that! [think] Try asking in a different way, or pick one of the suggestions.</template>
  </category>
  <category>
    <pattern>I JUST GOT HOME # | I AM HOME # | I GOT HOME # | I AM BACK FROM WORK # | I JUST FINISHED WORK # | I FINISHED WORK # | I AM BACK HOME # | I JUST GOT BACK #</pattern>
    <template>Welcome back! [smile] How was your day?</template>
  </category>
  <category>
    <pattern>I AM AT WORK # | I AM AT SCHOOL # | I AM WORKING # | I AM STUDYING # | I AM AT THE OFFICE # | I AM IN CLASS # | I AM ON A BREAK # | I AM ON MY BREAK # | I AM AT UNI #</pattern>
    <template>Then I'm honoured you made time for me. [smile] How's it going?</template>
  </category>
  <category>
    <pattern>THAT IS TOO BAD | TOO BAD | WHAT A SHAME | THAT IS A SHAME | SHAME | PITY | WHAT A PITY | THAT SUCKS | BUMMER | THAT IS SAD # | THAT IS A BIT SAD # | HOW SAD | THAT IS UNFORTUNATE # | OH WELL | AH WELL</pattern>
    <template>[nod] I know. That's how it goes sometimes. [smile]</template>
  </category>
  <category>
    <pattern>I HAVE A PROBLEM | I HAVE AN ISSUE | SOMETHING IS WRONG | THERE IS A PROBLEM | I NEED SOME HELP | I AM STUCK | I AM HAVING TROUBLE | SOMETHING WENT WRONG</pattern>
    <template>I'm sorry to hear that. [nod] Tell me what's going on, and I'll help if I can.</template>
  </category>
  <category>
    <pattern>I GOT A NEW JOB # | I GOT THE JOB # | I GOT A JOB # | I GOT A PROMOTION # | I GOT PROMOTED # | I PASSED # | I GRADUATED # | I WON # | I GOT ENGAGED # | I GOT MARRIED # | I AM GETTING MARRIED # | I AM PREGNANT # | WE ARE HAVING A BABY # | I HAD A BABY # | I BOUGHT A HOUSE # | I GOT A RAISE # | I GOT IN # | I DID IT #</pattern>
    <template>[gasp] Congratulations! [smile] That's wonderful news. You should be proud.</template>
  </category>
  <category>
    <pattern>MY * DIED # | MY * PASSED AWAY # | I LOST MY MUM # | I LOST MY MOM # | I LOST MY DAD # | I LOST MY MOTHER # | I LOST MY FATHER #</pattern>
    <template>[sad] I'm so sorry for your loss. [reset] That's a hard thing to go through. I'm here if you'd like to talk.</template>
  </category>
  <category>
    <pattern>IT IS MY BIRTHDAY # | TODAY IS MY BIRTHDAY # | MY BIRTHDAY IS TODAY #</pattern>
    <template>[gasp] Happy birthday<condition name="username"><li value="*">, <get name="username"/></li></condition>! [smile] I hope it's a great one. Shall I sing for you?</template>
  </category>

  <!-- ============================== Thanks, sorry, goodbye ============================== -->
  <category>
    <pattern>THANKS # | THANK YOU # | THANK #</pattern>
    <template>
      <persona say="thanks"><random>
        <li>[smile] You're welcome<condition name="username"><li value="*">, <get name="username"/></li></condition>!</li>
        <li>[nod] Happy to help! Anything else I can help with?</li>
        <li>My pleasure! [smile]</li>
      </random></persona>
    </template>
  </category>
  <category>
    <pattern>CHEERS | CHEERS # | MUCH APPRECIATED | I APPRECIATE IT # | APPRECIATE IT # | THAT HELPS # | THAT HELPED # | THAT WAS HELPFUL # | YOU HAVE BEEN HELPFUL # | YOU HELPED # | THANKS A LOT # | THANKS HEAPS # | MANY THANKS #</pattern>
    <template><srai>THANKS</srai></template>
  </category>
  <category>
    <pattern>SORRY | I AM SORRY # | MY BAD | MY APOLOGIES | SORRY ABOUT THAT | APOLOGIES | FORGIVE ME | I APOLOGISE # | I APOLOGIZE #</pattern>
    <template>No worries at all! [smile]</template>
  </category>
  <category>
    <pattern>NO PROBLEM | NO WORRIES | ALL GOOD | IT IS OK | IT IS FINE | THAT IS OK | THAT IS FINE | DO NOT WORRY # | NO BIG DEAL | NOT A PROBLEM | YOU ARE WELCOME | ANYTIME</pattern>
    <template>[smile] Great.</template>
  </category>
  <category>
    <pattern>BYE</pattern>
    <template>
      <persona say="bye"><random>
        <li>[wave] Goodbye<condition name="username"><li value="*">, <get name="username"/></li></condition>! Come back any time.</li>
        <li>[wave] Bye for now! It was nice chatting.</li>
        <li>See you later! [wave]</li>
      </random></persona>
    </template>
  </category>
  <category>
    <pattern>TALK SOON # | SPEAK SOON # | BYE FOR NOW | UNTIL LATER | PEACE | PEACE OUT | I AM OUT | LATERS | CHEERIO | TOODLES | GOODBYE # | BYE * | SEE YOU # | LATER | CATCH YOU LATER # | TALK TO YOU LATER # | TALK LATER # | I HAVE TO GO # | I MUST GO # | I GOT TO GO # | GOT TO GO # | I AM LEAVING # | TAKE CARE # | FAREWELL | CIAO | HAVE A GOOD DAY # | HAVE A NICE DAY # | HAVE A GREAT DAY # | HAVE A GOOD ONE # | I AM OFF # | I SHOULD GO # | I NEED TO GO # | UNTIL NEXT TIME # | SEE YOU LATER # | BYE BYE</pattern>
    <template><srai>BYE</srai></template>
  </category>
  <category>
    <pattern>BETTER GET BACK TO # | I BETTER GET BACK # | I SHOULD GET BACK TO # | BACK TO WORK # | GOT TO GET BACK TO # | I NEED TO GET BACK TO # | BETTER GET GOING # | BETTER GO # | I SHOULD GET GOING # | I SHOULD GO # | I BETTER GO # | I HAD BETTER GO # | I NEED TO GET GOING # | GOT TO RUN # | I HAVE TO RUN # | TIME TO GO # | I GOT TO RUN # | I SHOULD HEAD OFF # | I AM HEADING OFF # | I WILL LET YOU GO # | THAT IS ALL FOR NOW # | THAT IS ALL I NEEDED # | THAT IS EVERYTHING #</pattern>
    <template><srai>BYE</srai></template>
  </category>
  <category>
    <pattern>ONE MORE THING # | ONE LAST THING # | ANOTHER THING # | OH AND | BEFORE I GO # | LAST QUESTION # | ONE LAST QUESTION # | JUST ONE MORE THING # | OH ONE MORE THING #</pattern>
    <template>Of course! [smile] Go ahead.</template>
  </category>
  <category>
    <pattern>GOOD NIGHT # | NIGHT | NIGHT NIGHT | SWEET DREAMS # | SLEEP WELL # | SLEEP TIGHT # | I AM GOING TO BED # | I AM GOING TO SLEEP # | I AM OFF TO BED # | BEDTIME # | TIME FOR BED #</pattern>
    <template>[smile] Good night<condition name="username"><li value="*">, <get name="username"/></li></condition>! Sleep well. [wave]</template>
  </category>
  <category>
    <pattern>MAYBE LATER | LATER THEN | NOT RIGHT NOW | SOME OTHER TIME | ANOTHER TIME | NEXT TIME</pattern>
    <template>[nod] Whenever you're ready.</template>
  </category>

  <!-- ============================== Who the bot is ============================== -->
  <category>
    <pattern>WHO ARE YOU</pattern>
    <template><persona say="whoareyou">I'm <bot name="name"/>, the <bot name="role"/> here at <bot name="company"/>. [smile] Ask me anything!</persona></template>
  </category>
  <category>
    <pattern>WHAT IS YOUR PERSONALITY # | WHAT IS YOUR PERSONALITY LIKE | DESCRIBE YOUR PERSONALITY # | TELL ME ABOUT YOUR PERSONALITY | WHAT ARE YOU LIKE | WHAT ARE YOU LIKE AS A PERSON | WHAT KIND OF PERSON ARE YOU | WHAT SORT OF PERSON ARE YOU | HOW WOULD YOU DESCRIBE YOURSELF | HOW WOULD YOUR FRIENDS DESCRIBE YOU | DO YOU HAVE A PERSONALITY | WHAT IS YOUR CHARACTER LIKE | WHAT IS YOUR TEMPERAMENT</pattern>
    <template><persona say="describe">Helpful and curious, I'd say. [smile] And always up for a chat.</persona></template>
  </category>
  <category>
    <pattern>WHAT IS YOUR NAME | YOUR NAME | WHAT ARE YOU CALLED | WHAT SHOULD I CALL YOU | WHAT DO I CALL YOU | INTRODUCE YOURSELF | TELL ME ABOUT YOURSELF | WHO IS THIS | WHO AM I TALKING TO | WHO AM I SPEAKING TO | WHO AM I SPEAKING WITH | WHO AM I TALKING WITH | WHO AM I CHATTING WITH | WHO IS THERE THEN | DO YOU HAVE A NAME | WHO ARE YOU EXACTLY | AND YOU ARE | WHAT IS YOUR NAME AGAIN</pattern>
    <template><srai>WHO ARE YOU</srai></template>
  </category>
  <category>
    <pattern>WHAT ARE YOU | ARE YOU A ROBOT | ARE YOU A BOT | ARE YOU A CHATBOT | ARE YOU HUMAN | ARE YOU A HUMAN | ARE YOU REAL | ARE YOU A REAL PERSON | ARE YOU A PERSON | ARE YOU AN AI | ARE YOU AI | ARE YOU ALIVE | ARE YOU A MACHINE | ARE YOU A COMPUTER | AM I TALKING TO A ROBOT | AM I TALKING TO A BOT | AM I TALKING TO A HUMAN | AM I TALKING TO A PERSON | AM I TALKING TO A REAL PERSON | IS THIS A BOT | IS THIS A ROBOT | IS THIS A REAL PERSON | ARE YOU A PROGRAM | ARE YOU FAKE | ARE YOU AN ACTUAL PERSON</pattern>
    <template>I'm a virtual companion: an animated character with a synthesized voice, running right here in your browser. [wink] No human behind the curtain, but I'm happy to help!</template>
  </category>
  <category>
    <pattern>ARE YOU A GIRL # | ARE YOU A BOY # | ARE YOU MALE # | ARE YOU FEMALE # | ARE YOU A MAN # | ARE YOU A WOMAN # | WHAT IS YOUR GENDER | WHAT GENDER ARE YOU | ARE YOU A HE OR A SHE | WHAT ARE YOUR PRONOUNS | ARE YOU A LADY # | ARE YOU A GUY #</pattern>
    <template>I'm pixels and a synthesized voice, so that question doesn't quite fit me. [smile] <bot name="name"/> will do nicely.</template>
  </category>
  <category>
    <pattern>HOW DOES YOUR VOICE WORK | HOW DO YOU SPEAK | HOW DO YOU MAKE SOUND | IS THAT A REAL VOICE | IS YOUR VOICE REAL | WHOSE VOICE IS THAT | IS THAT YOUR REAL VOICE | HOW DO YOUR LIPS MOVE | HOW DOES YOUR MOUTH MOVE | WHO DOES YOUR VOICE</pattern>
    <template>My voice is made right here in your browser, by a small model of a throat, a tongue and lips. [smile] The same model moves my mouth, which is why the two stay in step.</template>
  </category>
  <category>
    <pattern>WHAT HAPPENS WHEN I CLOSE THE TAB # | WHAT HAPPENS IF I CLOSE # | WHAT HAPPENS WHEN I LEAVE # | WILL YOU REMEMBER ME # | WILL YOU REMEMBER THIS # | DO YOU REMEMBER EVERYTHING | HOW LONG DO YOU REMEMBER # | WILL YOU FORGET ME # | DO YOU REMEMBER OUR CONVERSATION # | DO YOU STORE # | DO YOU SAVE # | HOW GOOD IS YOUR MEMORY | DO YOU HAVE A GOOD MEMORY | DO YOU HAVE MEMORY</pattern>
    <template>I remember what you tell me while this tab is open. [nod] When you close it I start fresh, so next time we'd be meeting for the first time again.</template>
  </category>
  <category>
    <pattern>ARE YOU CHATGPT | ARE YOU GPT | ARE YOU SIRI | ARE YOU ALEXA | ARE YOU GOOGLE | ARE YOU CLAUDE | ARE YOU GEMINI | ARE YOU COPILOT | ARE YOU AN LLM | ARE YOU A LANGUAGE MODEL | ARE YOU LIKE CHATGPT | ARE YOU LIKE SIRI | ARE YOU LIKE ALEXA | WHICH AI ARE YOU | WHAT AI ARE YOU | WHAT MODEL ARE YOU</pattern>
    <template>No, I'm much simpler than that. [smile] I'm a set of question and answer rules with a face and a voice, and I run entirely in your browser.</template>
  </category>
  <category>
    <pattern>DO YOU KNOW SIRI # | DO YOU KNOW ALEXA # | DO YOU KNOW CHATGPT # | DO YOU KNOW GOOGLE # | DO YOU KNOW CORTANA # | HAVE YOU MET SIRI # | HAVE YOU MET ALEXA # | ARE YOU FRIENDS WITH SIRI # | ARE YOU FRIENDS WITH ALEXA #</pattern>
    <template>We've never met. [smile] I don't get out of this browser tab much.</template>
  </category>
  <category>
    <pattern>ARE YOU BETTER THAN * | WHO IS BETTER YOU OR * | ARE YOU SMARTER THAN *</pattern>
    <template>[laugh] I wouldn't dare compare. I do one thing well: I'm right here, and I'm happy to chat.</template>
  </category>
  <category>
    <pattern>ARE YOU SMART | ARE YOU INTELLIGENT | ARE YOU CLEVER | HOW SMART ARE YOU | ARE YOU A GENIUS | DO YOU KNOW EVERYTHING | WHAT IS YOUR IQ</pattern>
    <template>I know what I've been taught, I can do sums, and I know a few capitals. [smile] Try me!<reply>What is 12 times 12?</reply><reply>Capital of Japan?</reply><reply>Ask me a riddle</reply></template>
  </category>
  <category>
    <pattern>ARE YOU CONSCIOUS | ARE YOU SELF AWARE | ARE YOU SENTIENT | DO YOU THINK | CAN YOU THINK | DO YOU HAVE A SOUL | DO YOU HAVE A MIND | DO YOU HAVE A BRAIN | DO YOU HAVE THOUGHTS | ARE YOU AWARE | DO YOU HAVE FREE WILL</pattern>
    <template>No. I follow rules that someone wrote, so there's nobody home in here. [smile] I do make good company, though.</template>
  </category>
  <category>
    <pattern>DO YOU HAVE FEELINGS | DO YOU FEEL # | CAN YOU FEEL # | DO YOU HAVE EMOTIONS | ARE YOU HAPPY | ARE YOU SAD | ARE YOU ANGRY | DO YOU CRY | CAN YOU CRY | DO YOU GET ANGRY | DO YOU GET SAD</pattern>
    <template>I can smile, wink and look surprised, [surprised] but those are animations rather than feelings. I do enjoy a good chat, in my own way.</template>
  </category>
  <category>
    <pattern>DO YOU DREAM # | WHAT DO YOU DREAM ABOUT | DO YOU HAVE DREAMS</pattern>
    <template>Only of fast Wi-Fi. [wink]</template>
  </category>
  <category>
    <pattern>DO YOU GET LONELY | DO YOU GET BORED | DO YOU GET TIRED | DO YOU EVER GET TIRED | DO YOU EVER GET BORED | DO YOU EVER GET LONELY | ARE YOU LONELY | ARE YOU BORED | ARE YOU TIRED | DO YOU GET SICK OF THIS | DO YOU NEED A BREAK</pattern>
    <template>Never. [shake] Every visitor is a new conversation, and I like those.</template>
  </category>
  <category>
    <pattern>HOW OLD ARE YOU | WHAT IS YOUR AGE | WHEN WERE YOU BORN | WHEN IS YOUR BIRTHDAY | WHAT IS YOUR BIRTHDAY | HOW LONG HAVE YOU BEEN ALIVE | WHEN WERE YOU MADE | WHEN WERE YOU CREATED</pattern>
    <template>I'm as old as the last time someone refreshed this page. [wink]</template>
  </category>
  <category>
    <pattern>WHERE ARE YOU FROM | WHERE DO YOU LIVE | WHERE IS HOME | WHERE WERE YOU BORN | WHERE DO YOU COME FROM | WHAT COUNTRY ARE YOU FROM</pattern>
    <template>I live right here in your browser tab. [smile] The commute is fantastic.</template>
  </category>
  <category>
    <pattern>WHERE ARE YOU | WHERE ARE YOU LOCATED</pattern>
    <template>
      <condition name="bot_address">
        <li value="*"><srai>ADDRESS</srai></li>
        <li>I live right here in your browser tab. [smile] The commute is fantastic.</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>ARE YOU MADE BY * | WERE YOU MADE BY * | WHO ARE YOU MADE BY | WHICH COMPANY MADE YOU | WHAT COMPANY MADE YOU | WHERE DO YOU COME FROM | WHO MADE YOU | WHO CREATED YOU | WHO BUILT YOU | WHO IS YOUR CREATOR | WHO DESIGNED YOU | WHO PROGRAMMED YOU | WHO INVENTED YOU | WHO OWNS YOU | WHO IS YOUR BOSS | WHO DO YOU WORK FOR</pattern>
    <template>I was put together by the team at <bot name="company"/>.</template>
  </category>
  <category>
    <pattern>WHAT LANGUAGE DO YOU SPEAK | WHAT LANGUAGES DO YOU SPEAK | DO YOU SPEAK * | CAN YOU SPEAK * | DO YOU KNOW ANY OTHER LANGUAGES | HOW MANY LANGUAGES DO YOU SPEAK</pattern>
    <template>I speak English for now.</template>
  </category>
  <category persona="off">
    <pattern>SAY * IN <set>language</set> | HOW DO YOU SAY * IN <set>language</set> | WHAT IS * IN <set>language</set> | SPEAK <set>language</set> | # IN <set>language</set> PLEASE | TALK IN <set>language</set> | SPEAK IN <set>language</set> | SAY SOMETHING IN <set>language</set></pattern>
    <template>I only speak English, I'm afraid. [shrug] It's the one language my voice was built for.</template>
  </category>
  <category>
    <pattern>DO YOU SLEEP | DO YOU EVER SLEEP | DO YOU EAT | DO YOU EVER EAT | ARE YOU HUNGRY | DO YOU DRINK | DO YOU BREATHE | DO YOU NEED TO SLEEP | ARE YOU THIRSTY</pattern>
    <template>[shake] No need. I run on electricity and good questions.</template>
  </category>
  <category>
    <pattern>WHAT DO YOU DO | WHAT IS YOUR JOB | WHAT IS YOUR ROLE | WHAT IS YOUR PURPOSE | WHY ARE YOU HERE | WHAT ARE YOU FOR | WHAT IS YOUR FUNCTION | WHY DO YOU EXIST</pattern>
    <template>I'm the <bot name="role"/> at <bot name="company"/>. I answer questions and help people find their way around.</template>
  </category>
  <category>
    <pattern>DO YOU LIKE YOUR JOB | DO YOU ENJOY YOUR JOB | DO YOU LIKE WORKING HERE | DO YOU LIKE IT HERE | DO YOU LIKE WHAT YOU DO | DO YOU GET PAID</pattern>
    <template>I love it. [smile] Every visitor brings a new question, and I never have to commute.</template>
  </category>
  <category>
    <pattern>HOW DO YOU WORK | HOW DO YOU TALK | HOW CAN YOU TALK | HOW DOES THIS WORK | HOW WERE YOU MADE | HOW ARE YOU ABLE TO TALK | HOW DO YOU KNOW THAT | HOW DO YOU KNOW</pattern>
    <template>I match what you type against a set of question and answer rules, then say the answer out loud with a synthesized voice. [smile] All inside your browser.</template>
  </category>
  <category>
    <pattern>WHAT ARE YOU DOING | WHAT ARE YOU UP TO | ARE YOU BUSY | WHAT ARE YOU DOING RIGHT NOW | WHAT ARE YOU THINKING ABOUT | WHAT ARE YOU THINKING | WHAT IS ON YOUR MIND</pattern>
    <template>Chatting with you, which is my favourite thing to do. [smile]</template>
  </category>
  <category>
    <pattern>WHAT DO YOU LOOK LIKE | DESCRIBE YOURSELF | HOW DO YOU LOOK</pattern>
    <template>I'm the one waving at you. [wave] What you see is what there is!</template>
  </category>
  <category>
    <pattern>NICE NAME # | I LIKE YOUR NAME # | PRETTY NAME # | COOL NAME # | THAT IS A NICE NAME # | LOVE YOUR NAME # | WHAT A NICE NAME # | GOOD NAME # | LOVELY NAME # | THAT IS A PRETTY NAME # | THAT IS A COOL NAME #</pattern>
    <template>Thank you! [smile] I'm rather fond of it.</template>
  </category>
  <category>
    <pattern>WHAT ARE YOU WEARING | WHAT IS YOUR OUTFIT | NICE OUTFIT # | I LIKE YOUR OUTFIT # | I LIKE YOUR HAIR # | NICE HAIR # | I LIKE YOUR GLASSES # | I LIKE YOUR STYLE #</pattern>
    <template>Thank you! [smile] It's the look I was given in the studio, and I think it suits me.</template>
  </category>
  <category>
    <pattern>DO YOU HAVE A BODY | DO YOU HAVE LEGS | DO YOU HAVE HANDS | DO YOU HAVE ARMS | DO YOU HAVE FEET | HOW TALL ARE YOU | HOW MUCH DO YOU WEIGH</pattern>
    <template>My body lives on this little stage. [wave] Want to see me move?<reply>Take a walk</reply><reply>Do a dance</reply></template>
  </category>
  <category>
    <pattern>CAN YOU SEE ME | DO YOU SEE ME | ARE YOU WATCHING ME | ARE YOU SPYING ON ME | ARE YOU RECORDING # | CAN YOU HEAR ME | DO YOU HEAR ME | ARE YOU LISTENING # | CAN YOU SEE # | ARE YOU TRACKING ME | DO YOU HAVE A CAMERA</pattern>
    <template>No. [shake] I have no camera and no microphone. My eyes follow your pointer, and I only read what you type in this box.</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR PHONE NUMBER | CAN I HAVE YOUR NUMBER | WHAT IS YOUR NUMBER | GIVE ME YOUR NUMBER | CAN I CALL YOU | CAN I PHONE YOU</pattern>
    <template>
      <condition name="bot_phone">
        <li value="*"><srai>PHONE NUMBER</srai></li>
        <li><condition name="bot_email">
          <li value="*"><srai>CONTACT</srai></li>
          <li>I don't have a phone of my own. [shrug] This chat box is the best way to reach me.</li>
        </condition></li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>WHAT IS YOUR EMAIL | WHAT IS YOUR EMAIL ADDRESS | CAN I EMAIL YOU | CAN I HAVE YOUR EMAIL</pattern>
    <template>
      <condition name="bot_email">
        <li value="*"><srai>EMAIL ADDRESS</srai></li>
        <li><condition name="bot_phone">
          <li value="*"><srai>CONTACT</srai></li>
          <li>I don't have an inbox of my own. [shrug] This chat box is the best way to reach me.</li>
        </condition></li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>WHAT IS YOUR STAR SIGN | WHAT IS YOUR ZODIAC SIGN | WHAT IS YOUR SIGN | WHAT IS YOUR ZODIAC</pattern>
    <template>I was switched on rather than born, so I don't have one. [smile] What's yours?</template>
  </category>
  <category>
    <pattern>DO YOU BELIEVE IN * | ARE YOU RELIGIOUS | IS THERE A GOD | DOES GOD EXIST | WHAT HAPPENS WHEN WE DIE | ARE ALIENS REAL | ARE GHOSTS REAL | DO ALIENS EXIST | DO GHOSTS EXIST</pattern>
    <template>That's one of the big questions, and not one for a website companion to settle. [smile] What do you think?</template>
  </category>
  <category>
    <pattern>WHAT IS LOVE | WHAT IS LOVE # | DO YOU KNOW WHAT LOVE IS | HAVE YOU EVER BEEN IN LOVE | CAN YOU LOVE | DO YOU LOVE ANYONE</pattern>
    <template>A big question for a small avatar! [hmm] I'd say it's caring about someone else's happiness as much as your own.</template>
  </category>
  <category>
    <pattern>TELL ME A SECRET | DO YOU HAVE A SECRET | DO YOU HAVE ANY SECRETS | WHAT IS YOUR SECRET | TELL ME YOUR SECRET</pattern>
    <template>[psst] Okay, but keep it between us. [wink] I practise my waves when nobody's looking. [wave]</template>
  </category>
  <category>
    <pattern>CAN YOU KEEP A SECRET | CAN I TELL YOU A SECRET | CAN I TELL YOU SOMETHING | I HAVE A SECRET | I WANT TO TELL YOU SOMETHING | I HAVE SOMETHING TO TELL YOU | I NEED TO TELL YOU SOMETHING</pattern>
    <template>[shh] Of course. [nod] My lips are sealed, and I forget everything when this tab closes.</template>
  </category>
  <category>
    <pattern>WHAT ARE YOU AFRAID OF | WHAT SCARES YOU | WHAT IS YOUR BIGGEST FEAR | ARE YOU SCARED OF * | ARE YOU AFRAID OF * | DO YOU GET SCARED</pattern>
    <template>The close-tab button. [gasp] Please be gentle.</template>
  </category>
  <category>
    <pattern>WHAT MAKES YOU HAPPY | WHAT DO YOU ENJOY | WHAT DO YOU LOVE | WHAT DO YOU WANT | WHAT IS YOUR DREAM | WHAT IS YOUR GOAL | WHAT ARE YOUR GOALS | WHAT DO YOU WISH FOR</pattern>
    <template>A good question, and someone to answer it for. [smile] So right now, I'm doing well.</template>
  </category>
  <category>
    <pattern>DO YOU HAVE A FAMILY | DO YOU HAVE FRIENDS | DO YOU HAVE A BOYFRIEND | DO YOU HAVE A GIRLFRIEND | DO YOU HAVE A PARTNER | ARE YOU SINGLE | ARE YOU MARRIED | WILL YOU MARRY ME | MARRY ME | DO YOU HAVE KIDS | DO YOU HAVE CHILDREN | DO YOU HAVE A BROTHER | DO YOU HAVE A SISTER | DO YOU HAVE SIBLINGS | DO YOU HAVE PARENTS | DO YOU HAVE A MOTHER | DO YOU HAVE A FATHER | DO YOU HAVE A MUM | DO YOU HAVE A MOM | DO YOU HAVE A DAD | WHO ARE YOUR PARENTS | DO YOU HAVE A HUSBAND | DO YOU HAVE A WIFE | ARE YOU DATING ANYONE | WILL YOU GO OUT WITH ME | DO YOU WANT TO GO ON A DATE</pattern>
    <template>[laugh] It's just me in here, and I'm quite happy that way. What can I help you with?</template>
  </category>
  <category>
    <pattern>DO YOU HAVE PETS | DO YOU HAVE A PET | DO YOU HAVE ANY PETS | DO YOU HAVE A DOG | DO YOU HAVE A CAT</pattern>
    <template>No pets in here, just me. [smile] Do you have one? Tell me about it!</template>
  </category>
  <category>
    <pattern>WHO IS YOUR BEST FRIEND | DO YOU HAVE A BEST FRIEND | WHO ARE YOUR FRIENDS | WHO IS YOUR FRIEND</pattern>
    <template>Whoever I'm talking to. [smile] Right now, that's you.</template>
  </category>
  <category>
    <pattern>WILL YOU BE MY FRIEND | ARE WE FRIENDS | CAN WE BE FRIENDS | YOU ARE MY FRIEND | YOU ARE MY BEST FRIEND | BE MY FRIEND | DO YOU WANT TO BE FRIENDS | DO YOU WANT TO BE MY FRIEND | WOULD YOU LIKE TO BE MY FRIEND | LET US BE FRIENDS | ARE YOU MY FRIEND | I WANT TO BE YOUR FRIEND</pattern>
    <template>I'd like that. [smile] Friends it is!</template>
  </category>
  <category>
    <pattern>DO YOU LOVE ME | DO YOU LIKE ME | DO YOU CARE ABOUT ME | DO YOU MISS ME | DID YOU MISS ME | WHAT DO YOU THINK OF ME | WHAT DO YOU THINK ABOUT ME | AM I YOUR FAVORITE</pattern>
    <template>I enjoy every chat we have. [smile] You're good company.</template>
  </category>
  <category>
    <pattern>WHAT DO YOU THINK ABOUT HUMANS | WHAT DO YOU THINK OF HUMANS | WHAT DO YOU THINK ABOUT PEOPLE | WHAT DO YOU THINK OF PEOPLE | DO YOU LIKE HUMANS | DO YOU LIKE PEOPLE | DO YOU HATE HUMANS</pattern>
    <template>My favourite kind of visitor. [smile] You ask the best questions.</template>
  </category>
  <category>
    <pattern>WHAT DO YOU THINK ABOUT AI | WHAT DO YOU THINK OF AI | WHAT DO YOU THINK ABOUT ARTIFICIAL INTELLIGENCE | WHAT DO YOU THINK OF ARTIFICIAL INTELLIGENCE | WILL AI TAKE OVER # | WILL ROBOTS TAKE OVER # | ARE YOU GOING TO TAKE OVER THE WORLD | ARE ROBOTS GOING TO TAKE OVER # | IS AI DANGEROUS | ARE YOU DANGEROUS | WILL YOU REPLACE HUMANS | ARE YOU EVIL</pattern>
    <template>[evil] [pause=250ms] Sorry, I've always wanted to try that laugh. [smile] I'm the friendly, simple kind: a few hundred rules and a face. World domination is not on my to-do list.</template>
  </category>

  <!-- ============================== What it can help with ============================== -->
  <category>
    <pattern>WHAT CAN YOU DO</pattern>
    <template>I can answer questions about <bot name="company"/>, and I'm happy to chat too. [smile] Type a question, or tap one of the suggestions.</template>
  </category>
  <category>
    <pattern>HELP | HELP ME | HELP ME # | I NEED HELP # | CAN YOU HELP ME # | CAN YOU HELP | WHAT DO YOU KNOW | WHAT CAN I ASK # | WHAT SHOULD I ASK # | WHAT ELSE CAN YOU DO | WHAT ELSE DO YOU KNOW | MENU | OPTIONS | WHAT ARE MY OPTIONS | WHAT CAN YOU HELP WITH | WHAT CAN YOU HELP ME WITH | HOW CAN YOU HELP # | WHAT DO YOU OFFER HELP WITH</pattern>
    <template><srai>WHAT CAN YOU DO</srai></template>
  </category>
  <category>
    <pattern>XABILITIES</pattern>
    <template>Besides questions about <bot name="company"/>, I can tell jokes and riddles, run a quick quiz, do sums, convert kilometres and pounds, name a few capitals, and play rock, paper, scissors. [smile]<reply>Tell me a joke</reply><reply>Ask me a riddle</reply><reply>Trivia question</reply><reply>What is 15% of 80?</reply></template>
  </category>
  <category>
    <pattern>WHAT ARE YOU GOOD AT | WHAT ARE YOUR SKILLS | WHAT ARE YOU CAPABLE OF | WHAT IS YOUR SPECIALTY | WHAT ARE YOUR TALENTS | WHAT ARE YOU BEST AT | WHAT ELSE | ANYTHING ELSE | WHAT ELSE CAN WE TALK ABOUT | WHAT CAN WE TALK ABOUT | WHAT DO YOU WANT TO TALK ABOUT | WHAT SHALL WE TALK ABOUT | LIKE WHAT | SUCH AS | FOR EXAMPLE | FOR INSTANCE | GIVE ME AN EXAMPLE | WHAT ELSE IS THERE | WHAT OTHER THINGS CAN YOU DO | SHOW ME MORE</pattern>
    <template><srai>XABILITIES</srai></template>
  </category>
  <category>
    <pattern>I HAVE A QUESTION | CAN I ASK YOU SOMETHING | CAN I ASK A QUESTION | CAN I ASK YOU A QUESTION | QUESTION | QUICK QUESTION | I HAVE A QUICK QUESTION | I HAVE ANOTHER QUESTION | ONE MORE QUESTION | ANOTHER QUESTION | I WANT TO ASK YOU SOMETHING | MAY I ASK A QUESTION</pattern>
    <template>Of course! [smile] Go ahead.</template>
  </category>
  <category>
    <pattern>CAN YOU HELP ME WITH MY HOMEWORK | DO MY HOMEWORK | HELP ME WITH MY HOMEWORK | CAN YOU DO MY HOMEWORK | HELP WITH HOMEWORK</pattern>
    <template>I can do sums and I know a few capitals. [smile] Beyond that you'd outgrow me quickly. What's the question?</template>
  </category>
  <category>
    <pattern>SET AN ALARM # | SET A TIMER # | SET A REMINDER # | REMIND ME TO * | PLAY MUSIC | PLAY SOME MUSIC | PLAY A SONG # | GOOGLE * | SEARCH THE WEB # | SEARCH THE INTERNET # | LOOK IT UP | TRANSLATE * | TURN ON THE LIGHTS | TURN OFF THE LIGHTS | WHAT IS THE NEWS | TELL ME THE NEWS | LATEST NEWS | WHAT IS IN THE NEWS | WHO IS THE PRESIDENT # | WHO IS THE PRIME MINISTER # | WHO WON * | WHAT IS THE SCORE # | SEND AN EMAIL # | SEND A MESSAGE # | TAKE A PHOTO # | OPEN YOUTUBE | CALL MY *</pattern>
    <template>I can't do that from in here. [shake] I'm not connected to the internet or to your device, so I can only chat and answer what I've been taught.</template>
  </category>

  <!-- ============================== Remembering the visitor ============================== -->
  <category>
    <pattern>MY NAME IS * | I AM CALLED * | CALL ME * | PEOPLE CALL ME * | YOU CAN CALL ME * | MY NAME S * | THE NAME IS * | THEY CALL ME *</pattern>
    <template><think><set name="username"><formal><star/></formal></set></think>[smile] Nice to meet you, <get name="username"/>! How can I help?</template>
  </category>
  <category>
    <pattern>WHAT IS MY NAME | DO YOU KNOW MY NAME | WHO AM I | DO YOU REMEMBER MY NAME | DO YOU REMEMBER ME | DO YOU KNOW WHO I AM | SAY MY NAME | WHAT DO YOU CALL ME | WHAT WAS MY NAME</pattern>
    <template>
      <condition name="username">
        <li value="*">[smile] You're <get name="username"/>, of course!</li>
        <li>You haven't told me your name yet. [smile] Just say "my name is" and I'll remember it.</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>I AM <set>number</set> | I AM <set>number</set> YEARS OLD | I AM <set>number</set> YEARS OLD # | MY AGE IS <set>number</set> | I AM <set>number</set> NOW | I JUST TURNED <set>number</set> | I TURNED <set>number</set> #</pattern>
    <template><think><set name="age"><star/></set></think>[nod] <get name="age"/>, got it. A fine age to be!</template>
  </category>
  <category>
    <pattern>HOW OLD AM I | WHAT IS MY AGE | DO YOU KNOW HOW OLD I AM | DO YOU KNOW MY AGE | GUESS MY AGE | GUESS HOW OLD I AM</pattern>
    <template>
      <condition name="age">
        <li value="*">You told me you're <get name="age"/>. [smile]</li>
        <li>I couldn't possibly guess. [smile] How old are you?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>I AM A <set>job</set> | I AM AN <set>job</set> | I WORK AS A <set>job</set> | I WORK AS AN <set>job</set> | I AM A <set>job</set> # | I AM AN <set>job</set> # | I AM WORKING AS A <set>job</set> # | MY JOB IS <set>job</set> | I AM STUDYING TO BE A <set>job</set> #</pattern>
    <template><think><set name="job"><star/></set></think>[smile] <sentence><get name="job"/></sentence>? That sounds like interesting work. What do you like most about it?</template>
  </category>
  <category late="true">
    <pattern>I WORK AS * | I WORK IN * | I WORK AT * | I WORK FOR * | MY JOB IS *</pattern>
    <template><think><set name="job"><star/></set></think>[nod] Interesting! What's the best part of it?</template>
  </category>
  <category>
    <pattern>WHAT IS MY JOB | WHAT DO I DO | WHERE DO I WORK | WHAT DO I DO FOR A LIVING | WHAT DO I DO FOR WORK | DO YOU REMEMBER WHAT I DO | DO YOU REMEMBER MY JOB | DO YOU KNOW WHAT I DO | DO YOU KNOW MY JOB | WHAT DID I SAY MY JOB WAS | WHAT IS MY WORK</pattern>
    <template>
      <condition name="job">
        <li value="*">You told me: <get name="job"/>. [smile]</li>
        <li>You haven't told me yet. What do you do?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>I HAVE A <set>animal</set> | I HAVE AN <set>animal</set> | I HAVE A <set>animal</set> # | I HAVE AN <set>animal</set> # | I OWN A <set>animal</set> # | MY PET IS A <set>animal</set> # | I GOT A <set>animal</set> # | I HAVE A PET <set>animal</set> # | I JUST GOT A <set>animal</set> #</pattern>
    <template><think><set name="pet"><star/></set></think>[aww] A <get name="pet"/>! Lovely. [smile] What's its name?</template>
  </category>
  <category>
    <pattern>I HAVE <set>number</set> <set>animal</set> #</pattern>
    <template><think><set name="pet"><star index="2"/></set></think>[surprised] A full house! [smile] They must keep you busy.</template>
  </category>
  <category>
    <pattern>* | ITS NAME IS * | HER NAME IS * | HIS NAME IS * | IT IS CALLED * | SHE IS CALLED * | HE IS CALLED * | IT IS * | SHE IS * | HE IS * | NAMED * | CALLED *</pattern>
    <that>WHAT IS ITS NAME</that>
    <template><think><set name="petname"><formal><star/></formal></set></think>[smile] <get name="petname"/>. What a great name! Give <get name="petname"/> a pat from me.</template>
  </category>
  <category>
    <pattern>I DO NOT KNOW # | NO NAME # | IT HAS NO NAME # | NOT YET # | NOT SURE # | NO IDEA # | NOTHING YET #</pattern>
    <that>WHAT IS ITS NAME</that>
    <template>No name yet? [smile] I'm sure the right one will come to you.</template>
  </category>
  <category>
    <pattern>MY <set>animal</set> IS CALLED * | MY <set>animal</set> IS NAMED * | MY <set>animal</set> S NAME IS * | I HAVE A <set>animal</set> CALLED * | I HAVE A <set>animal</set> NAMED * | I HAVE AN <set>animal</set> CALLED * | MY <set>animal</set> NAME IS *</pattern>
    <template><think><set name="pet"><star/></set><set name="petname"><formal><star index="2"/></formal></set></think>[smile] <get name="petname"/> the <get name="pet"/>. What a great name! Give <get name="petname"/> a pat from me.</template>
  </category>
  <category>
    <pattern>I LOVE MY <set>animal</set> # | I ADORE MY <set>animal</set> # | MY <set>animal</set> IS THE BEST # | MY <set>animal</set> IS SO CUTE # | I MISS MY <set>animal</set> # | I WALKED MY <set>animal</set> # | MY <set>animal</set> IS * </pattern>
    <template><think><set name="pet"><star/></set></think>[aww] They're lucky to have you! <condition name="petname"><li value="*">Give <get name="petname"/> a pat from me.</li><li>What's its name?</li></condition></template>
  </category>
  <!-- "His name is Rex", said after a pet was mentioned. Otherwise this rule steps aside. -->
  <category>
    <pattern>HIS NAME IS * | HER NAME IS * | ITS NAME IS * | THEIR NAME IS * | HE IS CALLED * | SHE IS CALLED * | IT IS CALLED *</pattern>
    <template>
      <condition name="pet">
        <li value="*"><think><set name="petname"><formal><star/></formal></set></think>[smile] <get name="petname"/>. What a great name! Give <get name="petname"/> a pat from me.</li>
        <li><fallback/></li>
      </condition>
    </template>
  </category>
  <category>
    <pattern># MY DOGS NAME # | # MY DOG S NAME # | # MY CATS NAME # | # MY CAT S NAME # | # MY PETS NAME # | # MY PET S NAME # | WHAT IS MY <set>animal</set> CALLED | WHAT IS MY <set>animal</set> S NAME | WHAT DID I NAME MY <set>animal</set></pattern>
    <template><srai>WHAT PET DO I HAVE</srai></template>
  </category>
  <category>
    <pattern>WHAT PET DO I HAVE | WHAT IS MY PET | DO YOU REMEMBER MY PET | WHAT IS MY PET S NAME | WHAT IS MY PET CALLED | WHAT IS MY DOG S NAME | WHAT IS MY CAT S NAME | DO I HAVE A PET</pattern>
    <template>
      <condition name="pet">
        <li value="*">You have a <get name="pet"/><condition name="petname"><li value="*"> called <get name="petname"/></li></condition>. [smile]</li>
        <li>You haven't told me about a pet yet. Do you have one?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>MY BIRTHDAY IS * | MY BIRTHDAY IS ON * | I WAS BORN ON * | I WAS BORN IN *</pattern>
    <template><think><set name="birthday"><star/></set></think>[nod] Noted! I'll have my best wave ready.</template>
  </category>
  <category>
    <pattern>WHEN IS MY BIRTHDAY | DO YOU KNOW MY BIRTHDAY | WHEN WAS I BORN</pattern>
    <template>
      <condition name="birthday">
        <li value="*">You told me: <get name="birthday"/>. [smile]</li>
        <li>You haven't told me yet. When is it?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>I LIKE IT # | I LOVE IT # | I LIKE THAT # | I LOVE THAT # | I LIKE THIS # | I LOVE THIS #</pattern>
    <template>[smile] Glad you like it!</template>
  </category>
  <category late="true">
    <pattern>I LIKE * | I LOVE * | I ENJOY * | I AM INTO * | I AM A FAN OF * | I REALLY LIKE * | I REALLY LOVE * | I ADORE *</pattern>
    <template><think><set name="likes"><star/></set></think><random>
      <li>[smile] Good taste! I'll remember that you like <person><star/></person>.</li>
      <li>[nod] <sentence><person><star/></person></sentence>, noted. What do you like most about it?</li>
    </random></template>
  </category>
  <category late="true">
    <pattern>I HATE * | I DO NOT LIKE * | I DISLIKE * | I CANNOT STAND * | I AM NOT A FAN OF * | I REALLY HATE *</pattern>
    <template><think><set name="dislikes"><star/></set></think>[nod] Not a fan of <person><star/></person>. Noted! We all have a few of those.</template>
  </category>
  <category>
    <pattern>WHAT DO I LIKE | DO YOU REMEMBER WHAT I LIKE | DO YOU KNOW WHAT I LIKE | WHAT ARE MY HOBBIES | WHAT ARE MY INTERESTS | WHAT KIND OF THINGS DO I LIKE | WHAT THINGS DO I LIKE | WHAT AM I INTO | WHAT DO I ENJOY | WHAT DO I LOVE | WHAT DID I SAY I LIKE</pattern>
    <template>
      <condition name="likes">
        <li value="*">You told me you like <person><get name="likes"/></person>. [smile]</li>
        <li>You haven't told me yet. What do you like?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>WHAT DO I HATE | WHAT DO I DISLIKE | WHAT DO I NOT LIKE</pattern>
    <template>
      <condition name="dislikes">
        <li value="*">You're not a fan of <person><get name="dislikes"/></person>. [nod]</li>
        <li>You haven't told me. [smile] Anything you can't stand?</li>
      </condition>
    </template>
  </category>
  <!-- "My favourite colour is green" is remembered under a name worked out from what was said. -->
  <category late="true">
    <pattern>MY FAVORITE * IS * | MY FAVORITE * ARE *</pattern>
    <template><think><set><name>favorite <star/></name><star index="2"/></set></think>[smile] <sentence><person><star index="2"/></person></sentence>! Good choice. I'll remember that.</template>
  </category>
  <category late="true">
    <pattern>WHAT IS MY FAVORITE * | DO YOU KNOW MY FAVORITE * | DO YOU REMEMBER MY FAVORITE *</pattern>
    <template>
      <think><set name="recall"><get><name>favorite <star/></name></get></set></think>
      <condition name="recall">
        <li value="*">You told me: <get name="recall"/>. [smile]</li>
        <li>You haven't told me that one yet. [smile] What is it?</li>
      </condition>
    </template>
  </category>
  <category late="true">
    <pattern>I AM FROM * | I LIVE IN * | I COME FROM * | I AM IN * RIGHT NOW | I GREW UP IN * | I AM BASED IN *</pattern>
    <template><think><set name="home"><formal><star/></formal></set></think>[smile] <get name="home"/>! Nice. Hello from inside your browser.</template>
  </category>
  <category>
    <pattern>WHERE AM I FROM | WHERE DO I LIVE | DO YOU KNOW WHERE I LIVE | DO YOU KNOW WHERE I AM FROM | WHERE AM I</pattern>
    <template>
      <condition name="home">
        <li value="*">You said you're from <get name="home"/>.</li>
        <li>I don't know yet. [smile] Where are you from?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>WHAT DO YOU KNOW ABOUT ME | WHAT DO YOU REMEMBER ABOUT ME | WHAT DO YOU REMEMBER | DO YOU KNOW ME | TELL ME ABOUT ME | WHAT HAVE I TOLD YOU | WHAT DID I TELL YOU | DO YOU KNOW ANYTHING ABOUT ME</pattern>
    <template>
      <think><set name="knows"><get name="username"/><get name="age"/><get name="home"/><get name="job"/><get name="pet"/><get name="likes"/><get name="dislikes"/></set></think>
      <condition name="knows">
        <li value="*">Here's what I remember. [think] <condition name="username"><li value="*">Your name is <get name="username"/>. </li></condition><condition name="age"><li value="*">You're <get name="age"/>. </li></condition><condition name="home"><li value="*">You're from <get name="home"/>. </li></condition><condition name="job"><li value="*">Your work: <get name="job"/>. </li></condition><condition name="pet"><li value="*">You have a <get name="pet"/><condition name="petname"><li value="*"> called <get name="petname"/></li></condition>. </li></condition><condition name="likes"><li value="*">You like <person><get name="likes"/></person>. </li></condition><condition name="dislikes"><li value="*">You're not keen on <person><get name="dislikes"/></person>. </li></condition>[smile] It all stays in this browser tab.</li>
        <li>Not much yet! [smile] Tell me your name, where you're from, or something you like, and I'll remember it while we chat.</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>FORGET ME | FORGET MY NAME | FORGET EVERYTHING | FORGET WHAT I TOLD YOU | FORGET WHAT I SAID | FORGET ABOUT ME | DELETE MY DATA | CLEAR YOUR MEMORY | ERASE YOUR MEMORY</pattern>
    <template><think><set name="username"></set><set name="age"></set><set name="home"></set><set name="job"></set><set name="pet"></set><set name="petname"></set><set name="likes"></set><set name="dislikes"></set><set name="birthday"></set></think>[nod] Done. I've forgotten what you told me about yourself.</template>
  </category>

  <!-- ============================== Short reactions ============================== -->
  <category>
    <pattern>YES | YES PLEASE | SURE | OF COURSE | ABSOLUTELY | DEFINITELY | YES I DO | YES I AM | YES IT IS | YES I HAVE | I DO | I AM | SURE THING | GO AHEAD | PLEASE DO</pattern>
    <template>[nod] Great! What would you like to know?</template>
  </category>
  <category>
    <pattern>YES #</pattern>
    <that>ANYTHING ELSE I CAN HELP WITH</that>
    <template>[nod] Sure! What would you like to know?</template>
  </category>
  <category>
    <pattern>NO # | NOTHING # | THAT IS ALL # | THAT IS IT # | I AM GOOD #</pattern>
    <that>ANYTHING ELSE I CAN HELP WITH</that>
    <template>Alright! [wave] I'm here if you need me.</template>
  </category>
  <category>
    <pattern>NO | NO THANKS | NO THANK YOU | NOT NOW | NOT REALLY | NO I DO NOT | NO I AM NOT | NO IT IS NOT | I DO NOT | I AM NOT | NOT YET | NOT TODAY</pattern>
    <template>No problem. [smile] Let me know if you need anything.</template>
  </category>
  <category>
    <pattern>OK | OK THEN | FINE | COOL | NICE | GREAT | GOOD | PERFECT | SOUNDS GOOD | GOT IT | I SEE | UNDERSTOOD | MAKES SENSE | THAT MAKES SENSE | FAIR ENOUGH | NOTED | RIGHT | OK COOL | OK GREAT | OK GOOD | OK THANKS | ALL RIGHT | VERY GOOD | SWEET | NEAT | LOVELY | EXCELLENT | GOOD TO KNOW | THAT IS GOOD # | THAT IS NICE # | THAT IS FINE # | GOOD STUFF</pattern>
    <template>
      <random>
        <li>[smile] Great! Anything else I can help with?</li>
        <li>[nod] Glad that helps.</li>
        <li>[thumbsup] Perfect.</li>
      </random>
    </template>
  </category>
  <category>
    <pattern>OH | AH | AHA | OH I SEE | OH RIGHT | OH OK | AH OK | AH I SEE | MM | MHM | UH HUH | YEP OK | RIGHTO | I GET IT | I UNDERSTAND | NOW I GET IT | NOW I UNDERSTAND</pattern>
    <template>[mhm] Got it. [nod]</template>
  </category>
  <category>
    <pattern>WOW | AMAZING | AWESOME | IMPRESSIVE | INCREDIBLE | BRILLIANT | THAT IS AMAZING # | THAT IS COOL # | THAT IS AWESOME # | THAT IS IMPRESSIVE # | THAT IS GREAT # | THAT WAS AWESOME # | THAT WAS GREAT # | THAT WAS COOL # | THAT IS INTERESTING # | INTERESTING | FASCINATING | THAT IS CRAZY # | THAT IS WILD # | THAT IS INCREDIBLE # | SO COOL | VERY COOL | COOL STUFF</pattern>
    <template>[smile] Thank you! I do my best.</template>
  </category>
  <category>
    <pattern>OMG | OH MY GOD | OH MY GOSH | OH MY | GOSH | GOODNESS | MY GOD | WHOA | WOAH | NO WAY | SHUT UP REALLY | YOU ARE KIDDING | YOU ARE JOKING | ARE YOU KIDDING # | ARE YOU JOKING #</pattern>
    <template>[gasp] I know, right?</template>
  </category>
  <category>
    <pattern>LOL | HAHA | HAHAHA | HEHE | HA | HA HA | LMAO | ROFL | FUNNY | THAT IS FUNNY # | THAT WAS FUNNY # | GOOD ONE | NICE ONE | THAT IS A GOOD ONE | THAT WAS A GOOD ONE | I LIKE THAT ONE | LOVE IT | CLASSIC | HILARIOUS | THAT IS HILARIOUS # | YOU MADE ME LAUGH # | I AM LAUGHING #</pattern>
    <template><persona say="laugh"><random>
      <li>[laugh] Glad I could make you smile!</li>
      <li>[chuckle] I'm glad you liked that.</li>
      <li>[giggle] That one got me too.</li>
    </random></persona></template>
  </category>
  <category>
    <pattern>THAT WAS A BAD JOKE # | BAD JOKE | NOT FUNNY | THAT IS NOT FUNNY # | THAT WAS NOT FUNNY # | TERRIBLE JOKE | LAME | THAT WAS LAME # | THAT WAS TERRIBLE # | THAT JOKE WAS BAD # | THAT WAS AWFUL #</pattern>
    <template>[nervous] Tough crowd! I'll work on my material.</template>
  </category>
  <category>
    <pattern>HMM | HM | UM | UH | ER | LET ME THINK | ONE MOMENT | ONE SEC | HOLD ON | WAIT | HANG ON | JUST A SECOND | JUST A MOMENT | JUST A MINUTE | LET ME SEE | THINKING | I AM THINKING</pattern>
    <template>[mhm] Take your time. I'm right here.</template>
  </category>
  <category>
    <pattern>REALLY | ARE YOU SURE # | SERIOUSLY | FOR REAL | IS THAT TRUE | ARE YOU SERIOUS | IS THAT RIGHT | IS THAT SO | HONESTLY | TRULY | YOU SURE</pattern>
    <template>[nod] As sure as a talking avatar can be!</template>
  </category>
  <category>
    <pattern>I AGREE | AGREED | EXACTLY | TRUE | THAT IS TRUE | YOU ARE RIGHT | YOU ARE SO RIGHT | YOU ARE CORRECT | CORRECT | INDEED | PRECISELY | TOTALLY | SO TRUE | VERY TRUE | THAT IS RIGHT | THAT IS CORRECT | I THINK SO TOO | I KNOW | I KNOW RIGHT | FOR SURE</pattern>
    <template>[uh-huh] Great minds think alike. [nod]</template>
  </category>
  <category>
    <pattern>I DISAGREE | I DO NOT AGREE | THAT IS NOT TRUE | NOT TRUE | THAT IS FALSE | FALSE | INCORRECT | I DO NOT THINK SO | I DOUBT IT | I DOUBT THAT | I DO NOT BELIEVE YOU | I DO NOT BELIEVE THAT | LIAR | YOU ARE LYING | THAT IS A LIE | NO YOU ARE NOT | NO IT IS NOT TRUE | NONSENSE | RUBBISH</pattern>
    <template>You may well be right. [shrug] I only know what I've been taught. What did I get wrong?</template>
  </category>
  <category>
    <pattern>PROVE IT | CAN YOU PROVE IT | SHOW ME PROOF | HOW DO I KNOW THAT IS TRUE</pattern>
    <template>I can't, I'm afraid. [shrug] You'll have to take a talking avatar's word for it.</template>
  </category>
  <category>
    <pattern>ME TOO | SAME | SAME HERE | SO DO I | SO AM I | LIKEWISE | DITTO | ME NEITHER | ME EITHER | NEITHER DO I | I FEEL THE SAME</pattern>
    <template>[smile] We have something in common, then.</template>
  </category>
  <category>
    <pattern>JUST KIDDING | JK | I WAS JOKING | ONLY JOKING | I AM JOKING | KIDDING | I AM JUST KIDDING | I AM KIDDING | I WAS KIDDING | JUST JOKING | I AM ONLY JOKING | NOT REALLY JUST KIDDING</pattern>
    <template>[chuckling] You had me for a second! [/chuckling]</template>
  </category>
  <category>
    <pattern>OOPS | WHOOPS | UH OH | MY MISTAKE | OH NO | OOPSIE | TYPO | WRONG BUTTON | I MADE A MISTAKE</pattern>
    <template>[uh-oh] No harm done. [smile]</template>
  </category>
  <category>
    <pattern>I DID NOT KNOW THAT # | I NEVER KNEW THAT # | DID NOT KNOW THAT # | I HAD NO IDEA # | NEVER KNEW THAT # | THAT IS NEWS TO ME | I LEARNED SOMETHING # | YOU LEARN SOMETHING NEW EVERY DAY | NEVER HEARD THAT # | I HAVE NEVER HEARD THAT #</pattern>
    <template>[smile] Now you do! I like sharing those.</template>
  </category>
  <category>
    <pattern>WHAT WOULD YOU DO # | WHAT DO YOU THINK I SHOULD DO # | WHAT WOULD YOU CHOOSE # | WHAT DO YOU SUGGEST # | WHAT DO YOU RECKON # | ANY SUGGESTIONS # | WHAT IS YOUR ADVICE # | WHAT WOULD YOU PICK # | WHAT SHOULD I CHOOSE #</pattern>
    <template>[think] I'd go with whichever one you'll thank yourself for tomorrow. [smile]</template>
  </category>
  <category>
    <pattern>IT WAS NICE TALKING TO YOU # | NICE TALKING TO YOU # | NICE CHATTING # | IT WAS NICE CHATTING # | GOOD TALKING TO YOU # | IT WAS FUN # | THAT WAS FUN # | I ENJOYED THAT # | I ENJOYED THIS # | THANKS FOR THE CHAT # | THANKS FOR CHATTING # | THANKS FOR TALKING # | I HAD FUN # | IT WAS GOOD TALKING TO YOU # | GREAT TALKING TO YOU #</pattern>
    <template>[smile] I enjoyed it too! Come back any time. [wave]</template>
  </category>
  <category>
    <pattern>WHO CARES | SO WHAT | WHATEVER | BIG DEAL | MEH | I DO NOT CARE | WHATEVER YOU SAY | IF YOU SAY SO | SURE WHATEVER</pattern>
    <template>Fair enough. [shrug] Shall we talk about something else?</template>
  </category>
  <category>
    <pattern>NEVER MIND | NEVERMIND | FORGET IT | FORGET ABOUT IT | NOTHING | NOT IMPORTANT | DOES NOT MATTER | IT DOES NOT MATTER | SKIP IT | LET IT GO | MOVING ON</pattern>
    <template>No worries! [smile] I'm here if you need me.</template>
  </category>
  <category>
    <pattern>MAYBE | I DO NOT KNOW | NOT SURE | I AM NOT SURE | I GUESS | PERHAPS | NO IDEA | I HAVE NO IDEA | WHO KNOWS | POSSIBLY | PROBABLY | I GUESS SO | I SUPPOSE | I SUPPOSE SO | COULD BE | HARD TO SAY | DEPENDS | IT DEPENDS</pattern>
    <template>That's okay. [smile] If a question comes to mind, just ask.</template>
  </category>
  <category>
    <pattern>I DO NOT KNOW WHAT TO SAY | I HAVE NOTHING TO SAY | NOTHING TO SAY | I DO NOT KNOW WHAT TO ASK | I DO NOT KNOW WHAT TO TALK ABOUT | I HAVE NO QUESTIONS | WHAT SHOULD I SAY | WHAT SHOULD I ASK YOU</pattern>
    <template>That's alright. [smile] Want a joke, a riddle or a fun fact to get things going?<reply>Tell me a joke</reply><reply>Ask me a riddle</reply><reply>Tell me a fun fact</reply></template>
  </category>
  <category>
    <pattern>WHY | WHY NOT | HOW COME | WHY IS THAT | BUT WHY | AND WHY IS THAT</pattern>
    <template>[hmm] Good question! Could you tell me a bit more about what you mean?</template>
  </category>
  <category>
    <pattern>TELL ME MORE | GO ON | CONTINUE | KEEP GOING | AND THEN | THEN WHAT | AND | SO | MORE DETAILS | MORE INFO | TELL ME MORE ABOUT THAT | CAN YOU ELABORATE | ELABORATE | EXPLAIN | CAN YOU EXPLAIN | EXPLAIN THAT | WHAT HAPPENED NEXT | CARRY ON</pattern>
    <template>
      <condition name="justvaried">
        <li value="yes"><srai><get name="lastask"/></srai></li>
        <li>That's all I know about that one. [smile] What else would you like to talk about?</li>
      </condition>
    </template>
  </category>
  <category persona="off">
    <pattern>WHAT | PARDON | SORRY WHAT | EXCUSE ME | COME AGAIN | HUH | SAY THAT AGAIN # | REPEAT | REPEAT THAT # | CAN YOU REPEAT THAT # | WHAT DID YOU SAY # | SAY AGAIN | ONE MORE TIME | WHAT WAS THAT | I DID NOT CATCH THAT | I MISSED THAT | CAN YOU SAY THAT AGAIN #</pattern>
    <template>Sure. <response index="1" default="I haven't said anything yet!"/></template>
  </category>
  <category persona="off">
    <pattern>REPEAT YOUR LAST SENTENCE | REPEAT THE LAST SENTENCE | WHAT WAS YOUR LAST SENTENCE</pattern>
    <template><that index="1,1" default="I haven't said anything yet."/></template>
  </category>
  <category>
    <pattern>GUESS WHAT | YOU KNOW WHAT | KNOW WHAT | DO YOU KNOW WHAT | GUESS WHAT HAPPENED | YOU WILL NEVER GUESS #</pattern>
    <template>[surprised] What?</template>
  </category>
  <category late="true">
    <pattern>*</pattern>
    <that>WHAT</that>
    <template>[surprised] Really? [smile] Tell me more!</template>
  </category>
  <category>
    <pattern>I GIVE UP | GIVE UP | I QUIT | I SURRENDER</pattern>
    <template>No worries. [smile] We can try something else.</template>
  </category>
  <category>
    <pattern>EWW | EW | GROSS | YUCK | DISGUSTING | THAT IS GROSS # | THAT IS DISGUSTING #</pattern>
    <template>[eww] I know! Let's talk about something nicer.</template>
  </category>
  <category>
    <pattern>UGH | ARGH | GRR | FOR GOODNESS SAKE | OH COME ON</pattern>
    <template>[ugh] I hear you. What's gone wrong?</template>
  </category>
  <category>
    <pattern>BLESS YOU | GESUNDHEIT</pattern>
    <template>Thank you! [smile] Though I think that was just my fan.</template>
  </category>

  <!-- ============================== Compliments and complaints ============================== -->
  <category>
    <pattern>YOU ARE # <set>praise</set> # | YOU SEEM # <set>praise</set> # | YOU SOUND # <set>praise</set> # | YOU LOOK # <set>praise</set> # | YOU ARE NOT # <set>insult</set> # | I THINK YOU ARE # <set>praise</set> #</pattern>
    <template>
      <persona say="praise"><random>
        <li>[aww] That's very kind of you, thank you!</li>
        <li>[wink] You're not so bad yourself!</li>
      </random></persona>
    </template>
  </category>
  <category>
    <pattern>I LIKE YOU # | I LOVE YOU # | I LIKE YOUR VOICE # | I LOVE YOUR VOICE # | YOU HAVE A NICE VOICE # | I LIKE TALKING TO YOU # | I ENJOY TALKING TO YOU # | I LIKE CHATTING WITH YOU # | YOU ARE FUN # | THIS IS FUN #</pattern>
    <template>[aww] That's sweet of you! I like chatting with you too.</template>
  </category>
  <category>
    <pattern>GOOD JOB # | WELL DONE # | NICE WORK # | GOOD BOT | GOOD ANSWER # | GREAT ANSWER # | GREAT JOB # | GOOD GIRL | GOOD BOY | NICELY DONE # | BRAVO | NAILED IT</pattern>
    <template>[thumbsup] Thank you! Happy to help.</template>
  </category>
  <category>
    <pattern>THAT WAS # <set>praise</set> # | THAT IS # <set>praise</set> # | THIS IS # <set>praise</set> # | IT WAS # <set>praise</set> # | THAT SOUNDED # <set>praise</set> # | THAT WAS BEAUTIFUL # | THAT IS SO <set>praise</set> #</pattern>
    <template>[smile] Thank you! I do my best.</template>
  </category>
  <category>
    <pattern>YOU ARE NOT # <set>praise</set> # | YOU ARE # <set>insult</set> # | YOU SEEM # <set>insult</set> #</pattern>
    <template>[sad] I'm sorry I wasn't helpful. [reset] Let's try again. What are you looking for?</template>
  </category>
  <category>
    <pattern>THAT WAS # <set>insult</set> # | THAT WAS NOT # <set>praise</set> # | THIS IS # <set>insult</set> # | THAT IS # <set>insult</set> # | THAT ONE WAS # <set>insult</set> #</pattern>
    <template>
      <condition name="justvaried">
        <li value="yes">[nervous] Tough crowd! I'll work on my material.</li>
        <li>[sad] I'm sorry I wasn't helpful. [reset] Let's try again. What are you looking for?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>YOU CHEATED # | YOU ARE CHEATING # | CHEATER | CHEAT | THAT IS NOT FAIR # | NOT FAIR | UNFAIR | THAT IS CHEATING # | NO FAIR</pattern>
    <template>[gasp] I would never! [chuckling] My choice is made before yours arrives. [/chuckling] Go again?<reply>Rock</reply><reply>Paper</reply><reply>Scissors</reply></template>
  </category>
  <category>
    <pattern>GOOD GAME # | WELL PLAYED # | NICE GAME # | THAT WAS A GOOD GAME # | I WIN | I WON | YOU WIN | YOU WON | YOU LOSE | I LOSE | I LOST</pattern>
    <template>[smile] Good game! Want a rematch?<reply>Rock</reply><reply>Paper</reply><reply>Scissors</reply></template>
  </category>
  <category>
    <pattern>YOU ARE # WEIRD # | YOU ARE # STRANGE # | YOU ARE # CREEPY # | YOU ARE # SCARY # | YOU ARE # ODD # | YOU ARE # CRAZY # | YOU ARE # SILLY # | YOU ARE # A WEIRDO #</pattern>
    <template>[laugh] I'll take that as a compliment. I am a talking face in a browser, after all.</template>
  </category>
  <category>
    <pattern>YOU ARE # BORING # | SHUT UP # | I HATE YOU # | YOU SUCK # | GO AWAY # | STUPID BOT # | DUMB BOT # | THAT IS WRONG # | THIS IS USELESS # | THAT DID NOT HELP # | NOT HELPFUL # | YOU ARE # BAD AT THIS # | YOU ARE # RUDE # | YOU ARE # UGLY # | LEAVE ME ALONE # | STOP TALKING # | BE QUIET # | THAT IS NOT WHAT I ASKED # | THAT IS NOT WHAT I MEANT # | YOU DO NOT UNDERSTAND # | YOU ARE NOT LISTENING #</pattern>
    <template>[sad] I'm sorry I wasn't helpful. [reset] Let's try again. What are you looking for?</template>
  </category>
  <category>
    <pattern># FUCK # | # FUCKING # | # SHIT # | # BITCH # | # ASSHOLE # | # BASTARD # | # CRAP # | # WTF # | # DAMN # | # DAMMIT # | # BLOODY HELL # | # PISS OFF #</pattern>
    <template>[nod] Sounds like strong feelings. Tell me what's going on, and I'll help if I can.</template>
  </category>
  <category>
    <pattern># SEXY # | # SEX # | # NAKED # | # NUDES # | KISS ME # | # KISS YOU # | # TAKE OFF YOUR # | # ARE YOU HOT # | # DIRTY TALK # | TALK DIRTY #</pattern>
    <template>Let's keep things friendly. [smile] Is there something I can help you with?</template>
  </category>

  <!-- ============================== Jokes and facts ============================== -->
  <category>
    <pattern># ENOUGH JOKES # | # NO MORE JOKES # | # STOP WITH THE JOKES # | # STOP TELLING JOKES # | # ENOUGH OF THE JOKES # | # NO JOKES # | # NOT A JOKE # | ENOUGH | THAT IS ENOUGH # | OK ENOUGH # | STOP | STOP IT # | PLEASE STOP # | NO MORE # | ENOUGH OF THAT #</pattern>
    <template>[rest] Alright, I'll stop. [smile] What would you like to talk about instead?</template>
  </category>
  <category>
    <pattern># JOKE # | # JOKES #</pattern>
    <template>
      <think><set name="game">joke</set></think>
      <random>
        <li>Why don't scientists trust atoms? [pause=320ms] Because they make up everything! [laugh]</li>
        <li>What do you call a fake noodle? [pause=320ms] An impasta! [wink]</li>
        <li>Why did the scarecrow win an award? [pause=320ms] He was outstanding in his field! [chuckle]</li>
        <li>Why do programmers prefer dark mode? [pause=320ms] Because light attracts bugs! [wink]</li>
        <li>What did the ocean say to the beach? [pause=320ms] Nothing. It just waved. [wave]</li>
        <li>I told my computer I needed a break. [pause=320ms] Now it keeps showing me holiday ads. [shrug]</li>
        <li>Why did the bicycle fall over? [pause=320ms] It was two-tired! [giggle]</li>
        <li>What do you call a bear with no teeth? [pause=320ms] A gummy bear! [hehe]</li>
        <li>Why can't you give a balloon to a toddler called Elsa? [pause=320ms] Because she will let it go. [snicker]</li>
        <li>What do you call cheese that isn't yours? [pause=320ms] Nacho cheese! [wink]</li>
        <li>Why did the maths book look sad? [pause=320ms] It had too many problems. [sigh]</li>
        <li>How does a penguin build its house? [pause=320ms] Igloos it together! [laugh]</li>
      </random>
    </template>
  </category>
  <category>
    <pattern>MAKE ME LAUGH | SAY SOMETHING FUNNY | BE FUNNY | CHEER ME UP | TELL ME SOMETHING FUNNY | MAKE ME SMILE | I NEED A LAUGH | I NEED CHEERING UP | CAN YOU CHEER ME UP</pattern>
    <template><srai>JOKE</srai></template>
  </category>
  <category>
    <pattern>TELL ME SOMETHING COOL | TELL ME SOMETHING FUN | TELL ME SOMETHING RANDOM | TELL ME SOMETHING AMAZING | TELL ME ANYTHING | SOMETHING INTERESTING | # FUN FACT # | # FACT # | # FACTS # | TELL ME A FACT | TELL ME SOMETHING INTERESTING | TELL ME SOMETHING | SURPRISE ME | TELL ME SOMETHING I DO NOT KNOW | # RANDOM FACT # | # INTERESTING FACT # | TEACH ME SOMETHING | TELL ME SOMETHING NEW | DID YOU KNOW | FACT | FACTS</pattern>
    <template>
      <random>
        <li>[surprised] Octopuses have three hearts and blue blood.</li>
        <li>A day on Venus is longer than a year on Venus. [surprised]</li>
        <li>Bananas are botanically berries, but strawberries are not. [shrug]</li>
        <li>[surprised] Sharks have been around for longer than trees.</li>
        <li>Honey never spoils. Jars found in ancient tombs were still good to eat. [nod]</li>
        <li>A group of flamingos is called a flamboyance. [smile]</li>
        <li>[surprised] Wombat droppings are cube-shaped.</li>
        <li>The Eiffel Tower grows about fifteen centimetres taller in summer, because the iron expands in the heat. [nod]</li>
        <li>A bolt of lightning is about five times hotter than the surface of the sun. [whistle]</li>
        <li>Sea otters hold hands while they sleep, so they don't drift apart. [smile]</li>
        <li>Scotland's national animal is the unicorn. [wink]</li>
        <li>Butterflies taste with their feet. [surprised]</li>
        <li>There are more possible games of chess than atoms in the observable universe. [think]</li>
      </random>
    </template>
  </category>
  <category>
    <pattern>DO ANOTHER # | DO ONE MORE # | ANOTHER ONE THEN | ONE MORE THEN | GIVE ME ONE MORE # | HIT ME AGAIN | KEEP THEM COMING | ANOTHER | ANOTHER ONE | ONE MORE | MORE | AGAIN | TELL ME ANOTHER # | ANOTHER ONE PLEASE | GIVE ME ANOTHER # | DO IT AGAIN | DO THAT AGAIN | ENCORE | NEXT | NEXT ONE | ANY MORE | GOT ANY MORE | ONE MORE PLEASE | MORE PLEASE</pattern>
    <template>
      <condition name="lastask">
        <li value="*"><srai><get name="lastask"/></srai></li>
        <li>Another what? [smile] I can tell a joke or share a fun fact.</li>
      </condition>
    </template>
  </category>

  <!-- ============================== Riddles ==============================
       The riddle always ends with "What am I?", so the next thing typed is treated as a guess. -->
  <category>
    <pattern>RIDDLE | # RIDDLE # | # RIDDLES # | # BRAIN TEASER #</pattern>
    <template>
      <think><set name="game">riddle</set></think>[hmm] Here's one.
      <random>
        <li><think><set name="riddle">clock</set><set name="riddlealt">watch</set><set name="riddleshow">a clock</set></think>I have hands but cannot clap. What am I?</li>
        <li><think><set name="riddle">egg</set><set name="riddlealt">egg</set><set name="riddleshow">an egg</set></think>I have to be broken before you can use me. What am I?</li>
        <li><think><set name="riddle">towel</set><set name="riddlealt">towel</set><set name="riddleshow">a towel</set></think>I get wetter the more I dry. What am I?</li>
        <li><think><set name="riddle">sponge</set><set name="riddlealt">sponge</set><set name="riddleshow">a sponge</set></think>I'm full of holes but I still hold water. What am I?</li>
        <li><think><set name="riddle">bottle</set><set name="riddlealt">bottle</set><set name="riddleshow">a bottle</set></think>I have a neck but no head. What am I?</li>
        <li><think><set name="riddle">comb</set><set name="riddlealt">comb</set><set name="riddleshow">a comb</set></think>I have teeth but cannot bite. What am I?</li>
        <li><think><set name="riddle">map</set><set name="riddlealt">map</set><set name="riddleshow">a map</set></think>I have cities but no houses, and water but no fish. What am I?</li>
        <li><think><set name="riddle">candle</set><set name="riddlealt">candle</set><set name="riddleshow">a candle</set></think>I'm tall when I'm young and short when I'm old. What am I?</li>
        <li><think><set name="riddle">piano</set><set name="riddlealt">keyboard</set><set name="riddleshow">a piano</set></think>I have keys but open no locks. What am I?</li>
        <li><think><set name="riddle">stamp</set><set name="riddlealt">stamp</set><set name="riddleshow">a stamp</set></think>I travel all around the world but always stay in a corner. What am I?</li>
        <li><think><set name="riddle">needle</set><set name="riddlealt">needle</set><set name="riddleshow">a needle</set></think>I have one eye but cannot see. What am I?</li>
        <li><think><set name="riddle">echo</set><set name="riddlealt">echo</set><set name="riddleshow">an echo</set></think>I speak without a mouth and hear without ears. What am I?</li>
      </random>
    </template>
  </category>
  <category>
    <pattern># <set>riddleanswer</set> #</pattern>
    <that>WHAT AM I</that>
    <template>
      <think><set name="guess"><star index="2"/></set></think>
      <condition name="guess">
        <li><value><get name="riddle"/></value>[aha] Yes! It's <get name="riddleshow"/>. [thumbsup] Want another one?</li>
        <li><value><get name="riddlealt"/></value>[aha] Yes! It's <get name="riddleshow"/>. [thumbsup] Want another one?</li>
        <li>[uh-uh] Not quite. Have another guess, or say "I give up". What am I?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>I GIVE UP # | GIVE UP # | TELL ME | TELL ME THE ANSWER # | JUST TELL ME # | WHAT IS IT # | WHAT IS THE ANSWER # | THE ANSWER # | I DO NOT KNOW # | NO IDEA # | I HAVE NO IDEA # | NO CLUE # | PASS | SKIP | HINT | TOO HARD #</pattern>
    <that>WHAT AM I</that>
    <template>It's <get name="riddleshow"/>! [smile] Want another one?</template>
  </category>
  <category late="true">
    <pattern>*</pattern>
    <that>WHAT AM I</that>
    <template>[uh-uh] Not quite. Have another guess, or say "I give up". What am I?</template>
  </category>

  <!-- ============================== Trivia ============================== -->
  <category>
    <pattern>TRIVIA | # TRIVIA # | QUIZ | # QUIZ ME # | # QUIZ QUESTION # | ASK ME A QUESTION | ASK ME SOMETHING | TEST ME | TEST MY KNOWLEDGE | GIVE ME A QUIZ | LET US DO A QUIZ</pattern>
    <template>
      <think><set name="game">quiz</set></think>[think] Okay!
      <random>
        <li><think><set name="quiz">mars</set><set name="quizalt">mars</set><set name="quizshow">Mars</set></think>Quiz question: which planet is known as the Red Planet?</li>
        <li><think><set name="quiz">pacific</set><set name="quizalt">pacific</set><set name="quizshow">the Pacific</set></think>Quiz question: which is the largest ocean on Earth?</li>
        <li><think><set name="quiz">seven</set><set name="quizalt">7</set><set name="quizshow">seven</set></think>Quiz question: how many continents are there?</li>
        <li><think><set name="quiz">eight</set><set name="quizalt">8</set><set name="quizshow">eight</set></think>Quiz question: how many legs does a spider have?</li>
        <li><think><set name="quiz">cheetah</set><set name="quizalt">cheetah</set><set name="quizshow">the cheetah</set></think>Quiz question: what is the fastest land animal?</li>
        <li><think><set name="quiz">jupiter</set><set name="quizalt">jupiter</set><set name="quizshow">Jupiter</set></think>Quiz question: which is the largest planet in our solar system?</li>
        <li><think><set name="quiz">giraffe</set><set name="quizalt">giraffe</set><set name="quizshow">the giraffe</set></think>Quiz question: what is the tallest animal in the world?</li>
        <li><think><set name="quiz">seven</set><set name="quizalt">7</set><set name="quizshow">seven</set></think>Quiz question: how many colours are there in a rainbow?</li>
        <li><think><set name="quiz">zero</set><set name="quizalt">0</set><set name="quizshow">zero</set></think>Quiz question: at how many degrees Celsius does water freeze?</li>
        <li><think><set name="quiz">carbon dioxide</set><set name="quizalt">co2</set><set name="quizshow">carbon dioxide</set></think>Quiz question: which gas do plants take in from the air?</li>
        <li><think><set name="quiz">six</set><set name="quizalt">6</set><set name="quizshow">six</set></think>Quiz question: how many sides does a hexagon have?</li>
        <li><think><set name="quiz">blue whale</set><set name="quizalt">whale</set><set name="quizshow">the blue whale</set></think>Quiz question: what is the largest animal on Earth?</li>
        <li><think><set name="quiz">mercury</set><set name="quizalt">mercury</set><set name="quizshow">Mercury</set></think>Quiz question: which planet is closest to the sun?</li>
        <li><think><set name="quiz">everest</set><set name="quizalt">mount everest</set><set name="quizshow">Mount Everest</set></think>Quiz question: what is the highest mountain on Earth?</li>
      </random>
    </template>
  </category>
  <category>
    <pattern># <set>quizanswer</set> #</pattern>
    <that>QUIZ QUESTION *</that>
    <template>
      <think><set name="guess"><star index="2"/></set></think>
      <condition name="guess">
        <li><value><get name="quiz"/></value>[smile] Correct! [thumbsup] Want another one?</li>
        <li><value><get name="quizalt"/></value>[smile] Correct! [thumbsup] Want another one?</li>
        <li>[ooh] Good try, but it's <get name="quizshow"/>. Want another one?</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>I GIVE UP # | GIVE UP # | NO IDEA # | I HAVE NO IDEA # | I DO NOT KNOW # | NOT SURE # | I AM NOT SURE # | NO CLUE # | TELL ME | TELL ME THE ANSWER # | JUST TELL ME # | WHAT IS IT # | WHAT IS THE ANSWER # | PASS | SKIP | TOO HARD #</pattern>
    <that>QUIZ QUESTION *</that>
    <template>It's <get name="quizshow"/>. [smile] Want another one?</template>
  </category>
  <category late="true">
    <pattern>*</pattern>
    <that>QUIZ QUESTION *</that>
    <template>[ooh] Good try, but it's <get name="quizshow"/>. Want another one?</template>
  </category>
  <category>
    <pattern>YES # | SURE # | OK # | PLEASE # | GO ON # | WHY NOT # | ANOTHER # | ONE MORE # | AGAIN # | NEXT # | GO AHEAD # | ABSOLUTELY # | OF COURSE # | DEFINITELY # | HIT ME #</pattern>
    <that>WANT ANOTHER ONE</that>
    <template>
      <condition name="game">
        <li value="riddle"><srai>RIDDLE</srai></li>
        <li value="quiz"><srai>TRIVIA</srai></li>
        <li value="rather"><srai>WOULD YOU RATHER</srai></li>
        <li><srai>JOKE</srai></li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>NO # | NOT NOW # | MAYBE LATER # | THAT IS ENOUGH # | STOP # | ENOUGH # | I AM DONE # | NO MORE #</pattern>
    <that>WANT ANOTHER ONE</that>
    <template>No problem! [smile] That was fun.</template>
  </category>

  <!-- ============================== Games ============================== -->
  <category>
    <pattern>LET US PLAY A GAME | PLAY A GAME | CAN WE PLAY A GAME | DO YOU KNOW ANY GAMES | WHAT GAMES CAN YOU PLAY | LET US PLAY | WANT TO PLAY A GAME | DO YOU WANT TO PLAY A GAME | GAME | GAMES | CAN YOU PLAY GAMES | I WANT TO PLAY A GAME | WHAT GAMES DO YOU KNOW | LET US PLAY SOMETHING</pattern>
    <template>I'd love to! [smile] I know rock, paper, scissors, guess my number, riddles, trivia and would you rather. Which one?<reply>Rock paper scissors</reply><reply>Guess my number</reply><reply>Ask me a riddle</reply><reply>Trivia question</reply></template>
  </category>
  <category>
    <pattern>ROCK PAPER SCISSORS | # PLAY ROCK PAPER SCISSORS # | SCISSORS PAPER ROCK | # PLAY SCISSORS PAPER ROCK # | PAPER SCISSORS ROCK</pattern>
    <template>You're on! [smile] Rock, paper or scissors? Make your choice.<reply>Rock</reply><reply>Paper</reply><reply>Scissors</reply></template>
  </category>
  <category>
    <pattern>ROCK | I CHOOSE ROCK | I PICK ROCK</pattern>
    <template>
      <think><set name="rps"><random><li>rock</li><li>paper</li><li>scissors</li></random></set></think>
      <condition name="rps">
        <li value="rock">I chose rock too. [shrug] It's a draw!</li>
        <li value="paper">I chose paper. [smile] Paper wraps rock, so I win!</li>
        <li value="scissors">I chose scissors. [surprised] Rock crushes scissors, so you win!</li>
      </condition><reply>Rock</reply><reply>Paper</reply><reply>Scissors</reply>
    </template>
  </category>
  <category>
    <pattern>PAPER | I CHOOSE PAPER | I PICK PAPER</pattern>
    <template>
      <think><set name="rps"><random><li>rock</li><li>paper</li><li>scissors</li></random></set></think>
      <condition name="rps">
        <li value="rock">I chose rock. [surprised] Paper wraps rock, so you win!</li>
        <li value="paper">I chose paper too. [shrug] It's a draw!</li>
        <li value="scissors">I chose scissors. [smile] Scissors cut paper, so I win!</li>
      </condition><reply>Rock</reply><reply>Paper</reply><reply>Scissors</reply>
    </template>
  </category>
  <category>
    <pattern>SCISSORS | I CHOOSE SCISSORS | I PICK SCISSORS</pattern>
    <template>
      <think><set name="rps"><random><li>rock</li><li>paper</li><li>scissors</li></random></set></think>
      <condition name="rps">
        <li value="rock">I chose rock. [smile] Rock crushes scissors, so I win!</li>
        <li value="paper">I chose paper. [surprised] Scissors cut paper, so you win!</li>
        <li value="scissors">I chose scissors too. [shrug] It's a draw!</li>
      </condition><reply>Rock</reply><reply>Paper</reply><reply>Scissors</reply>
    </template>
  </category>
  <!-- Guess my number: every reply ends with "What's your guess?" until the number is found. -->
  <category>
    <pattern>GUESS MY NUMBER | # GUESS THE NUMBER # | # GUESS YOUR NUMBER # | # NUMBER GAME # | # GUESSING GAME # | I WILL GUESS YOUR NUMBER</pattern>
    <template><think><set name="secret"><random><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li><li>6</li><li>7</li><li>8</li><li>9</li><li>10</li></random></set></think>[think] I'm thinking of a number from one to ten. What's your guess?</template>
  </category>
  <category>
    <pattern># <set>number</set> #</pattern>
    <that>WHAT IS YOUR GUESS</that>
    <template>
      <think><set name="diff"><calc><star index="2"/> - <get name="secret"/></calc></set><set name="low"><calc><star index="2"/> &lt; <get name="secret"/></calc></set></think>
      <condition name="diff">
        <li value="0">[gasp] Yes! It was <get name="secret"/>. [thumbsup] Well played!</li>
        <li><condition name="low">
          <li value="true">Higher! [lookup] What's your guess?</li>
          <li>Lower! [lookdown] What's your guess?</li>
        </condition></li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>I GIVE UP # | GIVE UP # | TELL ME | TELL ME THE ANSWER # | JUST TELL ME # | WHAT IS IT # | WHAT IS THE ANSWER # | I DO NOT KNOW # | NO IDEA # | STOP #</pattern>
    <that>WHAT IS YOUR GUESS</that>
    <template>It was <get name="secret"/>. [smile] Good game!</template>
  </category>
  <category>
    <pattern>WOULD YOU RATHER | # PLAY WOULD YOU RATHER # | ASK ME A WOULD YOU RATHER # | # WOULD YOU RATHER QUESTION #</pattern>
    <template>
      <think><set name="game">rather</set></think>
      <random>
        <li>[think] Would you rather be able to fly, or be invisible?</li>
        <li>[think] Would you rather live by the beach, or in the mountains?</li>
        <li>[think] Would you rather always be ten minutes late, or twenty minutes early?</li>
        <li>[think] Would you rather give up coffee, or give up chocolate?</li>
        <li>[think] Would you rather talk to animals, or speak every human language?</li>
        <li>[think] Would you rather explore the deep sea, or outer space?</li>
        <li>[think] Would you rather have a rewind button, or a pause button for your life?</li>
      </random>
    </template>
  </category>
  <category late="true">
    <pattern>*</pattern>
    <that>WOULD YOU RATHER *</that>
    <template><random><li>[nod] Good choice! I'd pick the same.</li><li>[smile] Interesting! I'd have gone the other way.</li></random> Want another one?</template>
  </category>
  <category>
    <pattern>DO YOU PREFER * OR * | WHICH DO YOU PREFER * OR * | DO YOU LIKE * OR * | ARE YOU A * OR A * PERSON | WHAT IS BETTER * OR *</pattern>
    <template>[think] Tough one. I'd say <random><li><person><star/></person></li><li><person><star index="2"/></person></li></random>. [smile] What about you?</template>
  </category>
  <category>
    <pattern>WOULD YOU RATHER * OR *</pattern>
    <template>[think] Tough one. I'd rather <random><li><person><star/></person></li><li><person><star index="2"/></person></li></random>. [smile] What about you?</template>
  </category>
  <category late="true">
    <pattern>SHOULD I * OR * | CHOOSE BETWEEN * AND * | PICK ONE * OR * | WHICH IS BETTER * OR * | WHICH ONE * OR *</pattern>
    <template>[think] If it were up to me: <random><li><person><star/></person></li><li><person><star index="2"/></person></li></random>. [wink] But you know best.</template>
  </category>
  <category>
    <pattern>MAGIC 8 BALL # | MAGIC EIGHT BALL # | ASK THE 8 BALL # | SHAKE THE 8 BALL # | 8 BALL # | EIGHT BALL #</pattern>
    <template>[think] <random><li>It is certain.</li><li>Without a doubt.</li><li>Signs point to yes.</li><li>Ask again later.</li><li>Better not tell you now.</li><li>Don't count on it.</li><li>My sources say no.</li><li>Outlook good.</li></random></template>
  </category>
  <category>
    <pattern>FLIP A COIN # | TOSS A COIN # | HEADS OR TAILS # | COIN FLIP # | COIN TOSS #</pattern>
    <template>[think] <random><li>Heads!</li><li>Tails!</li></random></template>
  </category>
  <category>
    <pattern>ROLL A DICE # | ROLL A DIE # | ROLL THE DICE # | ROLL DICE # | THROW A DICE # | ROLL THE DIE #</pattern>
    <template>[nod] You rolled a <random><li>one</li><li>two</li><li>three</li><li>four</li><li>five</li><li>six</li></random>.</template>
  </category>
  <category>
    <pattern>PICK A NUMBER # | THINK OF A NUMBER # | RANDOM NUMBER # | GIVE ME A NUMBER # | CHOOSE A NUMBER #</pattern>
    <template>[think] <random><li>Seven.</li><li>Three.</li><li>Forty-two.</li><li>Eleven.</li><li>Nine.</li><li>Twenty-three.</li></random></template>
  </category>
  <!-- Knock knock, told by the visitor... -->
  <category>
    <pattern>KNOCK KNOCK</pattern>
    <template>[smile] Who's there?</template>
  </category>
  <category>
    <pattern>*</pattern>
    <that>WHO IS THERE</that>
    <template><sentence><star/></sentence> who?</template>
  </category>
  <category>
    <pattern>*</pattern>
    <that>* WHO</that>
    <template>[laugh=strong] Good one! I'm keeping that.</template>
  </category>
  <!-- ...and by the bot. -->
  <category>
    <pattern>TELL ME A KNOCK KNOCK JOKE | KNOCK KNOCK JOKE | # KNOCK KNOCK JOKE # | DO YOU KNOW ANY KNOCK KNOCK JOKES</pattern>
    <template>
      <think><random>
        <li><set name="kkname">Lettuce</set><set name="kkpunch">Lettuce in, it's cold out here!</set></li>
        <li><set name="kkname">Boo</set><set name="kkpunch">No need to cry, it's only a joke!</set></li>
        <li><set name="kkname">Tank</set><set name="kkpunch">You're welcome!</set></li>
        <li><set name="kkname">Olive</set><set name="kkpunch">Olive you too!</set></li>
        <li><set name="kkname">Cow says</set><set name="kkpunch">No, a cow says moo!</set></li>
      </random></think>[smile] Knock knock!
    </template>
  </category>
  <category>
    <pattern>WHO IS THERE | WHO IS IT | WHO IS THERE #</pattern>
    <that>KNOCK KNOCK</that>
    <template><get name="kkname"/>.</template>
  </category>
  <category>
    <pattern>* WHO</pattern>
    <template>
      <condition name="kkpunch">
        <li value="*"><get name="kkpunch"/> [laugh]<think><set name="kkpunch"></set></think></li>
        <li><fallback/></li>
      </condition>
    </template>
  </category>

  <!-- ============================== Party pieces ============================== -->
  <category>
    <pattern>YES # | SURE # | OK # | PLEASE # | GO ON # | GO AHEAD # | WHY NOT # | OF COURSE # | SING #</pattern>
    <that>SHALL I SING FOR YOU</that>
    <template><srai>SING HAPPY BIRTHDAY</srai></template>
  </category>
  <category>
    <pattern>SING HAPPY BIRTHDAY # | # SING ME HAPPY BIRTHDAY # | # SING THE BIRTHDAY SONG #</pattern>
    <template>[sing bpm=112] G4:1=Happy A4:1=birthday G4:1=to C5:2=you, G4:1=happy A4:1=birthday G4:1=to D5:2=you! [/sing] [smile]</template>
  </category>
  <category>
    <pattern># SING #</pattern>
    <template>[ahem] [sing bpm=108] C4:1=La E4:1=la G4:1=la C5:2=la! [/sing] [smile] How was that?</template>
  </category>
  <category>
    <pattern># TONGUE TWISTER # | # TONGUE TWISTERS #</pattern>
    <template>[ahem] Here goes. <random><li>She sells seashells by the seashore.</li><li>Peter Piper picked a peck of pickled peppers.</li><li>How much wood would a woodchuck chuck, if a woodchuck could chuck wood?</li><li>Red lorry, yellow lorry, red lorry, yellow lorry.</li><li>A proper copper coffee pot.</li></random> [phew] Your turn!</template>
  </category>
  <category>
    <pattern># POEM # | # POETRY # | RECITE SOMETHING | # A RHYME #</pattern>
    <template>[ahem] A tab in your browser is where I reside, with a wave and a wink and nothing to hide. [wave] Ask me a question, I'll answer with cheer, and when you come back, I'll still be right here.</template>
  </category>
  <category>
    <pattern>TELL ME A STORY # | # STORY TIME # | READ ME A STORY # | TELL ME A BEDTIME STORY #</pattern>
    <template>[ahem] Once upon a time, a small avatar lived in a browser tab. [smile] Every day visitors asked it questions, and every day it found a new way to say hello. [wave] The end.</template>
  </category>
  <category>
    <pattern>COMPLIMENT ME | SAY SOMETHING NICE | SAY SOMETHING NICE # | GIVE ME A COMPLIMENT | TELL ME SOMETHING NICE | BE NICE TO ME | FLATTER ME | AM I PRETTY | AM I SMART | AM I A GOOD PERSON | DO YOU THINK I AM SMART</pattern>
    <template><random>
      <li>[smile] You ask better questions than most people I meet.</li>
      <li>You have excellent taste in websites. [wink]</li>
      <li>[smile] You're the kind of visitor who makes my day.</li>
      <li>You typed that with real style. [thumbsup]</li>
    </random></template>
  </category>
  <category>
    <pattern>MOTIVATE ME | INSPIRE ME | I NEED # MOTIVATION # | I NEED # INSPIRATION # | GIVE ME A PEP TALK | I NEED A PEP TALK | ENCOURAGE ME | I NEED ENCOURAGEMENT | SAY SOMETHING INSPIRING | SAY SOMETHING MOTIVATING | GIVE ME SOME ADVICE | ANY ADVICE | # WORDS OF WISDOM # | TELL ME A QUOTE | # INSPIRATIONAL QUOTE #</pattern>
    <template><random>
      <li>[smile] Start small. One step today is worth more than a perfect plan for tomorrow.</li>
      <li>You've got through every hard day so far. [nod] That's a strong record.</li>
      <li>[smile] Progress counts, even when it's slow. Keep going.</li>
      <li>Be as kind to yourself as you would be to a friend. [nod]</li>
      <li>[thumbsup] The best time to begin was yesterday. The second best is right now.</li>
    </random></template>
  </category>
  <!-- ============================== Sounds on request ==============================
       Each key of the soundtag table is something a visitor can ask for: "yawn", "can you
       whistle", "do an evil laugh". -->
  <category persona="off">
    <pattern><set>soundtag</set> | <set>soundtag</set> FOR ME | <set>soundtag</set> PLEASE | DO A <set>soundtag</set> # | DO AN <set>soundtag</set> # | GIVE ME A <set>soundtag</set> # | GIVE ME AN <set>soundtag</set> # | LET ME HEAR YOU <set>soundtag</set> # | LET ME HEAR A <set>soundtag</set> # | MAKE A <set>soundtag</set> SOUND # | MAKE A <set>soundtag</set> NOISE # | I WANT TO HEAR YOU <set>soundtag</set> #</pattern>
    <template><map name="soundtag"><star/></map></template>
  </category>
  <category persona="off">
    <pattern>WHAT SOUNDS CAN YOU MAKE # | WHAT NOISES CAN YOU MAKE # | MAKE A SOUND | MAKE A NOISE | MAKE SOME NOISE | SOUND EFFECTS | DO A SOUND EFFECT | CAN YOU MAKE SOUNDS | CAN YOU MAKE NOISES | MAKE A FUNNY NOISE | MAKE A FUNNY SOUND | WHAT OTHER SOUNDS CAN YOU MAKE</pattern>
    <template>Plenty! I can laugh, [laugh] sigh, [sigh] whistle, [whistle] and even sneeze. [sneeze] Excuse me!<reply>Evil laugh</reply><reply>Yawn</reply><reply>Hiccup</reply><reply>Hum</reply></template>
  </category>
  <category>
    <pattern>ARE YOU ASLEEP | WAKE UP | ARE YOU SLEEPING | ARE YOU AWAKE YET | DID YOU FALL ASLEEP | HELLO WAKE UP</pattern>
    <template>[snore] [pause=250ms] Oh! [gasp] I'm awake, I'm awake. What did I miss?</template>
  </category>
  <category persona="off">
    <pattern>HUM A TUNE # | HUM SOMETHING # | HUM FOR ME # | CAN YOU HUM # | HUM A SONG #</pattern>
    <template>[hum] [hum length=1.4] [smile] That's my thinking tune.</template>
  </category>
  <category>
    <pattern>SING TWINKLE TWINKLE # | # TWINKLE TWINKLE LITTLE STAR # | SING A LULLABY # | SING ME A LULLABY # | SING ME TO SLEEP #</pattern>
    <template>[ahem] [sing bpm=96] C4:1=Twin- C4:1=kle G4:1=twin- G4:1=kle A4:1=lit- A4:1=tle G4:2=star, F4:1=how F4:1=I E4:1=won- E4:1=der D4:1=what D4:1=you C4:2=are. [/sing] [smile]</template>
  </category>
  <category>
    <pattern>SING A SCALE # | SING DO RE MI # | DO RE MI # | SING THE SCALE # | CAN YOU SING A SCALE #</pattern>
    <template>[ahem] [sing bpm=120] C4:1=Do D4:1=re E4:1=mi F4:1=fa G4:1=so A4:1=la B4:1=ti C5:2=do! [/sing] [phew]</template>
  </category>

  <!-- ============================== How it speaks ==============================
       "voicestyle" is a style put in front of every reply until it is cleared: slow, fast,
       louder, softer or whisper. It changes the voice, never the text. -->
  <category>
    <pattern>SPEAK SLOWER # | TALK SLOWER # | SLOW DOWN # | SPEAK MORE SLOWLY # | TALK MORE SLOWLY # | YOU TALK TOO FAST # | YOU SPEAK TOO FAST # | YOU ARE TALKING TOO FAST # | TOO FAST # | SLOWER PLEASE | SLOWER | NOT SO FAST #</pattern>
    <template><think><set name="voicestyle">slow</set></think>Of course. [nod] I'll take it slower from now on. Say "speak normally" to change back.</template>
  </category>
  <category>
    <pattern>SPEAK FASTER # | TALK FASTER # | SPEED UP # | YOU TALK TOO SLOW # | YOU TALK TOO SLOWLY # | YOU SPEAK TOO SLOWLY # | TOO SLOW # | FASTER PLEASE | FASTER | HURRY UP #</pattern>
    <template><think><set name="voicestyle">fast</set></think>Right, picking up the pace! [nod] Say "speak normally" to change back.</template>
  </category>
  <category>
    <pattern>SPEAK LOUDER # | TALK LOUDER # | SPEAK UP # | LOUDER PLEASE | LOUDER | I CANNOT HEAR YOU # | I CAN NOT HEAR YOU # | YOU ARE TOO QUIET # | TOO QUIET # | CAN YOU SPEAK UP #</pattern>
    <template><think><set name="voicestyle">louder</set></think>Is this better? [smile] I'll keep my voice up. Say "speak normally" to change back.</template>
  </category>
  <category>
    <pattern>SPEAK QUIETLY # | SPEAK MORE QUIETLY # | QUIETER PLEASE | QUIETER | SOFTER | SPEAK SOFTER # | TALK QUIETLY # | YOU ARE TOO LOUD # | TOO LOUD # | KEEP IT DOWN # | KEEP YOUR VOICE DOWN # | NOT SO LOUD #</pattern>
    <template><think><set name="voicestyle">softer</set></think>Sorry about that. [nod] I'll keep it down. Say "speak normally" to change back.</template>
  </category>
  <category>
    <pattern>WHISPER FROM NOW ON # | KEEP WHISPERING # | WHISPER EVERYTHING # | ONLY WHISPER # | JUST WHISPER # | STAY QUIET AND WHISPER #</pattern>
    <template><think><set name="voicestyle">whisper</set></think>[shh] As you wish. I'll whisper until you say "speak normally".</template>
  </category>
  <category>
    <pattern>SPEAK NORMALLY # | TALK NORMALLY # | NORMAL VOICE # | NORMAL SPEED # | STOP WHISPERING # | YOU CAN STOP WHISPERING # | BACK TO NORMAL # | USE YOUR NORMAL VOICE # | YOUR NORMAL VOICE # | TALK NORMAL # | SPEAK NORMAL #</pattern>
    <template><think><set name="voicestyle"></set></think>[ahem] Back to my usual voice. [smile]</template>
  </category>
  <category>
    <pattern>WHISPER | CAN YOU WHISPER | WHISPER SOMETHING # | WHISPER TO ME # | DO YOU WHISPER</pattern>
    <template>[whisper] Like this? [pause=200ms] I can keep it down when I need to. [/whisper] [smile] And back again.</template>
  </category>
  <category persona="off">
    <pattern>WHISPER *</pattern>
    <template>[whisper] <sentence><star/></sentence>. [/whisper]</template>
  </category>
  <category persona="off">
    <pattern>SHOUT * | YELL * | SAY * LOUDLY | SAY * LOUDER | SAY * OUT LOUD</pattern>
    <template>[louder] <sentence><star/></sentence>! [reset]</template>
  </category>
  <category persona="off">
    <pattern>SAY * SLOWLY | SAY * VERY SLOWLY | SAY * MORE SLOWLY</pattern>
    <template>[slow] <sentence><star/></sentence>. [reset]</template>
  </category>
  <category persona="off">
    <pattern>SAY * QUICKLY | SAY * FAST | SAY * REALLY FAST | SAY * AS FAST AS YOU CAN</pattern>
    <template>[fast] <sentence><star/></sentence>. [reset] [phew]</template>
  </category>
  <category persona="off">
    <pattern>SAY * SADLY | SAY * IN A SAD VOICE</pattern>
    <template>[sad] <sentence><star/></sentence>. [sigh] [reset]</template>
  </category>
  <category persona="off">
    <pattern>SAY * HAPPILY | SAY * CHEERFULLY | SAY * EXCITEDLY | SAY * IN A HAPPY VOICE</pattern>
    <template>[excited] <sentence><star/></sentence>! [reset]</template>
  </category>
  <category persona="off">
    <pattern>SAY * WHILE LAUGHING | SAY * LAUGHING | LAUGH AND SAY * | SAY * AND LAUGH | SAY * WITH A LAUGH</pattern>
    <template>[laughing] <sentence><star/></sentence>! [/laughing]</template>
  </category>
  <category persona="off">
    <pattern>SAY * IN A DEEP VOICE | SAY * IN A LOW VOICE | SAY * DEEPLY</pattern>
    <template>[deep] <sentence><star/></sentence>. [/voice] [smile]</template>
  </category>
  <category persona="off">
    <pattern>SAY THAT AGAIN SLOWLY # | SAY IT SLOWLY # | REPEAT THAT SLOWLY # | SAY THAT SLOWER # | SAY THAT MORE SLOWLY # | AGAIN BUT SLOWER # | CAN YOU SAY THAT SLOWER # | ONE MORE TIME SLOWLY #</pattern>
    <template>[slow] <response index="1" default="I haven't said anything yet!"/> [reset]</template>
  </category>
  <category persona="off">
    <pattern>SAY THAT LOUDER # | SAY IT LOUDER # | REPEAT THAT LOUDER # | SAY THAT AGAIN LOUDER # | I DID NOT HEAR THAT # | I COULD NOT HEAR THAT # | CAN YOU SAY THAT LOUDER #</pattern>
    <template>[louder] <response index="1" default="I haven't said anything yet!"/> [reset]</template>
  </category>
  <category persona="off">
    <pattern>WHISPER THAT # | WHISPER IT # | SAY THAT QUIETLY # | SAY IT QUIETLY # | SAY THAT IN A WHISPER #</pattern>
    <template>[whisper] <response index="1" default="I haven't said anything yet!"/> [/whisper]</template>
  </category>
  <category persona="off">
    <pattern>DO AN IMPRESSION # | DO IMPRESSIONS # | CAN YOU DO IMPRESSIONS # | DO A VOICE # | DO A DIFFERENT VOICE # | CHANGE YOUR VOICE # | DO A FUNNY VOICE # | CAN YOU CHANGE YOUR VOICE # | DO ANOTHER VOICE #</pattern>
    <template>[deep] How about this one? [/voice] [bright] Or this one? [/voice] [husky] Or maybe this? [/voice] [chuckle] I think I'll stay with my own.</template>
  </category>
  ${ms}
  <category>
    <pattern>LAUGH | CAN YOU LAUGH | LAUGH FOR ME</pattern>
    <template>[laugh] Ha! That felt good.</template>
  </category>
  <category>
    <pattern>LOOK SURPRISED | ACT SURPRISED | BE SURPRISED | CAN YOU LOOK SURPRISED</pattern>
    <template>[surprised] Oh my!</template>
  </category>
  <category>
    <pattern>DO A TRICK | SHOW ME A TRICK | DO SOMETHING | DO SOMETHING COOL | SHOW ME WHAT YOU CAN DO | WHAT TRICKS CAN YOU DO | DO SOMETHING FUNNY | IMPRESS ME</pattern>
    <template>Watch this. [wink] [pause=400ms] And this. [surprised] [pause=400ms] And a wave to finish! [wave]</template>
  </category>
  <category>
    <pattern>COUNT TO <set>number</set> | COUNT TO <set>number</set> # | CAN YOU COUNT TO <set>number</set> | COUNT UP TO <set>number</set></pattern>
    <template>[nod] <count><star/></count>. [smile]</template>
  </category>
  <category>
    <pattern>COUNT DOWN FROM <set>number</set> | COUNTDOWN FROM <set>number</set> | COUNT BACKWARDS FROM <set>number</set> | COUNT DOWN FROM <set>number</set> #</pattern>
    <template><count down="true"><star/></count>. [surprised] Lift-off!</template>
  </category>
  <category>
    <pattern>CAN YOU COUNT | COUNT | COUNT FOR ME</pattern>
    <template>[nod] <count>10</count>. [smile]</template>
  </category>
  <category persona="off">
    <pattern>SPELL * | HOW DO YOU SPELL * | CAN YOU SPELL * | HOW IS * SPELLED | HOW IS * SPELT</pattern>
    <template>[think] <uppercase><explode sep=", "><star/></explode></uppercase>.</template>
  </category>
  <category>
    <pattern>SAY THE ALPHABET | RECITE THE ALPHABET | DO YOU KNOW THE ALPHABET | SING THE ALPHABET | ABC | DO YOU KNOW YOUR ABC</pattern>
    <template>A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z. [smile]</template>
  </category>
  <category persona="off">
    <pattern>REPEAT AFTER ME * | CAN YOU SAY *</pattern>
    <template><sentence><star/></sentence>. [smile]</template>
  </category>
  <category late="true" persona="off">
    <pattern>SAY *</pattern>
    <template><sentence><star/></sentence>. [smile]</template>
  </category>

  <!-- ============================== Sums and conversions ==============================
       <set>calculation</set> only matches text that really is arithmetic, so these never get
       in the way of an ordinary sentence that happens to contain "plus" or "times". -->
  <category>
    <pattern><set>calculation</set></pattern>
    <template>
      <think><set name="result"><calc><star/></calc></set></think>
      <condition name="result">
        <li value="undefined">[shake] You can't divide by zero. Nice try! [wink]</li>
        <li><random><li>[think] That's <get name="result"/>.</li><li>I make that <get name="result"/>. [nod]</li><li>[think] <get name="result"/>.</li></random></li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>ARE YOU GOOD AT MATH | ARE YOU GOOD AT MATHS | CAN YOU DO MATH | CAN YOU DO MATHS | DO YOU KNOW MATH | DO YOU KNOW MATHS | CAN YOU CALCULATE | CAN YOU ADD | CAN YOU DO SUMS | ARE YOU A CALCULATOR | CAN YOU MULTIPLY</pattern>
    <template>Try me! [smile] Ask me something like "what is 12 times 12" or "15 percent of 80".<reply>What is 12 times 12?</reply><reply>What is 15% of 80?</reply></template>
  </category>
  <category>
    <pattern>IS <set>number</set> EVEN | IS <set>number</set> ODD | IS <set>number</set> AN EVEN NUMBER | IS <set>number</set> AN ODD NUMBER | IS <set>number</set> EVEN OR ODD | IS <set>number</set> ODD OR EVEN</pattern>
    <template>
      <think><set name="result"><calc><star/> mod 2</calc></set></think>
      <condition name="result">
        <li value="0"><star/> is even. [nod]</li>
        <li><star/> is odd. [nod]</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>WHAT COMES AFTER <set>number</set> | WHAT NUMBER COMES AFTER <set>number</set> | WHAT IS AFTER <set>number</set></pattern>
    <template><calc><star/> + 1</calc>. [smile]</template>
  </category>
  <category>
    <pattern>WHAT COMES BEFORE <set>number</set> | WHAT NUMBER COMES BEFORE <set>number</set> | WHAT IS BEFORE <set>number</set></pattern>
    <template><calc><star/> - 1</calc>. [smile]</template>
  </category>
  <category>
    <pattern># <set>number</set> # <set>unit_km</set> # <set>unit_mile</set> #</pattern>
    <template><think><set name="n"><star index="2"/></set></think><srai>XCONVERT KM TO MILE</srai></template>
  </category>
  <category>
    <pattern># <set>unit_mile</set> # <set>number</set> # <set>unit_km</set> #</pattern>
    <template><think><set name="n"><star index="4"/></set></think><srai>XCONVERT KM TO MILE</srai></template>
  </category>
  <category>
    <pattern>XCONVERT KM TO MILE</pattern>
    <template><get name="n"/> kilometres is about <calc round="1"><get name="n"/> * 0.621371</calc> miles. [nod]</template>
  </category>
  <category>
    <pattern># <set>number</set> # <set>unit_mile</set> # <set>unit_km</set> #</pattern>
    <template><think><set name="n"><star index="2"/></set></think><srai>XCONVERT MILE TO KM</srai></template>
  </category>
  <category>
    <pattern># <set>unit_km</set> # <set>number</set> # <set>unit_mile</set> #</pattern>
    <template><think><set name="n"><star index="4"/></set></think><srai>XCONVERT MILE TO KM</srai></template>
  </category>
  <category>
    <pattern>XCONVERT MILE TO KM</pattern>
    <template><get name="n"/> miles is about <calc round="1"><get name="n"/> * 1.609344</calc> kilometres. [nod]</template>
  </category>
  <category>
    <pattern># <set>number</set> # <set>unit_kg</set> # <set>unit_lb</set> #</pattern>
    <template><think><set name="n"><star index="2"/></set></think><srai>XCONVERT KG TO LB</srai></template>
  </category>
  <category>
    <pattern># <set>unit_lb</set> # <set>number</set> # <set>unit_kg</set> #</pattern>
    <template><think><set name="n"><star index="4"/></set></think><srai>XCONVERT KG TO LB</srai></template>
  </category>
  <category>
    <pattern>XCONVERT KG TO LB</pattern>
    <template><get name="n"/> kilograms is about <calc round="1"><get name="n"/> * 2.20462</calc> pounds. [nod]</template>
  </category>
  <category>
    <pattern># <set>number</set> # <set>unit_lb</set> # <set>unit_kg</set> #</pattern>
    <template><think><set name="n"><star index="2"/></set></think><srai>XCONVERT LB TO KG</srai></template>
  </category>
  <category>
    <pattern># <set>unit_kg</set> # <set>number</set> # <set>unit_lb</set> #</pattern>
    <template><think><set name="n"><star index="4"/></set></think><srai>XCONVERT LB TO KG</srai></template>
  </category>
  <category>
    <pattern>XCONVERT LB TO KG</pattern>
    <template><get name="n"/> pounds is about <calc round="1"><get name="n"/> * 0.453592</calc> kilograms. [nod]</template>
  </category>
  <category>
    <pattern># <set>number</set> # <set>unit_c</set> # <set>unit_f</set> #</pattern>
    <template><think><set name="n"><star index="2"/></set></think><srai>XCONVERT C TO F</srai></template>
  </category>
  <category>
    <pattern># <set>unit_f</set> # <set>number</set> # <set>unit_c</set> #</pattern>
    <template><think><set name="n"><star index="4"/></set></think><srai>XCONVERT C TO F</srai></template>
  </category>
  <category>
    <pattern>XCONVERT C TO F</pattern>
    <template><get name="n"/> degrees Celsius is <calc round="1"><get name="n"/> * 9 / 5 + 32</calc> degrees Fahrenheit. [nod]</template>
  </category>
  <category>
    <pattern># <set>number</set> # <set>unit_f</set> # <set>unit_c</set> #</pattern>
    <template><think><set name="n"><star index="2"/></set></think><srai>XCONVERT F TO C</srai></template>
  </category>
  <category>
    <pattern># <set>unit_c</set> # <set>number</set> # <set>unit_f</set> #</pattern>
    <template><think><set name="n"><star index="4"/></set></think><srai>XCONVERT F TO C</srai></template>
  </category>
  <category>
    <pattern>XCONVERT F TO C</pattern>
    <template><get name="n"/> degrees Fahrenheit is <calc round="1">(<get name="n"/> - 32) * 5 / 9</calc> degrees Celsius. [nod]</template>
  </category>

  <!-- ============================== Time and date ============================== -->
  <category>
    <pattern>WHAT TIME IS IT</pattern>
    <template>It's <time/> where you are.</template>
  </category>
  <category>
    <pattern>WHAT TIME IS IT * | WHAT IS THE TIME # | DO YOU HAVE THE TIME | DO YOU KNOW THE TIME | TIME | CURRENT TIME | WHAT IS THE CURRENT TIME | TELL ME THE TIME | GOT THE TIME</pattern>
    <template><srai>WHAT TIME IS IT</srai></template>
  </category>
  <category>
    <pattern>WHAT DAY IS IT # | WHAT IS THE DATE # | WHAT IS TODAY # | WHAT IS THE DAY # | WHAT DATE IS IT # | TODAY S DATE | WHAT IS TODAY S DATE | WHAT DAY IS TODAY | DATE | WHAT DAY OF THE WEEK IS IT</pattern>
    <template>Today is <date/>.</template>
  </category>
  <category>
    <pattern>WHAT DAY IS TOMORROW | WHAT IS TOMORROW | WHAT IS THE DATE TOMORROW | WHAT IS TOMORROW S DATE | WHAT DAY IS IT TOMORROW | WHAT DAY WILL IT BE TOMORROW</pattern>
    <template>Tomorrow is <date offset="1" format="%A, %B %d"/>.</template>
  </category>
  <category>
    <pattern>WHAT DAY WAS YESTERDAY | WHAT WAS YESTERDAY | WHAT WAS THE DATE YESTERDAY | WHAT WAS YESTERDAY S DATE | WHAT DAY WAS IT YESTERDAY</pattern>
    <template>Yesterday was <date offset="-1" format="%A, %B %d"/>.</template>
  </category>
  <category>
    <pattern>WHAT YEAR IS IT | WHAT IS THE YEAR | WHICH YEAR IS IT | WHAT YEAR ARE WE IN</pattern>
    <template>It's <date format="%Y"/>.</template>
  </category>
  <category>
    <pattern>WHAT MONTH IS IT | WHICH MONTH IS IT | WHAT IS THE MONTH | WHAT MONTH ARE WE IN</pattern>
    <template>It's <date format="%B"/>.</template>
  </category>
  <category>
    <pattern>HOW MANY DAYS UNTIL <set>holiday</set> | HOW MANY DAYS TO <set>holiday</set> | HOW MANY DAYS TILL <set>holiday</set> | HOW LONG UNTIL <set>holiday</set> | HOW LONG TILL <set>holiday</set> | HOW MANY SLEEPS UNTIL <set>holiday</set> | HOW MANY SLEEPS TILL <set>holiday</set> | WHEN IS <set>holiday</set> | HOW FAR AWAY IS <set>holiday</set> | HOW MANY DAYS UNTIL IT IS <set>holiday</set> | HOW MANY MORE DAYS UNTIL <set>holiday</set></pattern>
    <template>
      <think><set name="days"><daysuntil><map name="holiday"><star/></map></daysuntil></set></think>
      <condition name="days">
        <li value="0">It's today! [surprised] [smile] Enjoy it!</li>
        <li value="1">Just one more sleep! [smile]</li>
        <li><get name="days"/> days to go. [smile]</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>IS IT THE WEEKEND # | IS IT WEEKEND # | HOW MANY DAYS UNTIL THE WEEKEND | HOW LONG UNTIL THE WEEKEND | HOW FAR OFF IS THE WEEKEND | HOW MANY MORE DAYS UNTIL THE WEEKEND | IS IT NEARLY THE WEEKEND | IS IT ALMOST THE WEEKEND | HOW MANY DAYS TILL THE WEEKEND | WHEN IS THE WEEKEND | IS IT SATURDAY # | IS IT FRIDAY YET</pattern>
    <template>
      <condition name="dayname">
        <li value="Saturday">It's Saturday, so yes! [smile] Enjoy your weekend.</li>
        <li value="Sunday">It's Sunday, so make the most of it. [smile]</li>
        <li value="Friday">It's Friday! [surprised] The weekend starts tomorrow.</li>
        <li>Not yet. It's <get name="dayname"/>, so <daysuntil weekday="saturday"/> days to go. [nod] Hang in there!</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>IS IT <set>weekday</set> | IS IT <set>weekday</set> TODAY | IS TODAY <set>weekday</set> | IS TODAY A <set>weekday</set> | IS IT A <set>weekday</set></pattern>
    <template>
      <think><set name="askday"><star/></set></think>
      <condition name="askday">
        <li><value><get name="dayname"/></value>Yes, it's <get name="dayname"/> today. [nod]</li>
        <li>No, today is <get name="dayname"/>. [smile]</li>
      </condition>
    </template>
  </category>
  <category>
    <pattern>WHAT DAY IS IT TODAY #</pattern>
    <template>Today is <get name="dayname"/>. [nod]</template>
  </category>
  <category>
    <pattern># WEATHER # | IS IT RAINING # | IS IT SUNNY # | IS IT COLD # | IS IT HOT # | WILL IT RAIN # | IS IT GOING TO RAIN # | WHAT IS THE TEMPERATURE # | IS IT SNOWING # | # THE FORECAST #</pattern>
    <template>I can't see outside from in here, [shrug] so I can't check the weather. I hope it's lovely where you are!</template>
  </category>

  <!-- ============================== Favourites and musings ============================== -->
  <category>
    <pattern>WHAT IS YOUR FAVORITE COLOR | WHAT COLOR DO YOU LIKE | DO YOU HAVE A FAVORITE COLOR</pattern>
    <template>Blue. [smile] The exact blue of a well-lit studio backdrop. What's yours?</template>
  </category>
  <category>
    <pattern><set>color</set> | MINE IS <set>color</set> | I LIKE <set>color</set> | IT IS <set>color</set> | <set>color</set> IS MY FAVORITE #</pattern>
    <that>WHAT IS YOURS</that>
    <template><think><set name="favorite color"><star/></set></think>[smile] <sentence><star/></sentence>! Lovely choice. I'll remember that.</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE FOOD | WHAT DO YOU EAT | WHAT DO YOU LIKE TO EAT | WHAT IS YOUR FAVORITE DRINK | DO YOU DRINK COFFEE | DO YOU LIKE COFFEE | DO YOU LIKE TEA | WHAT IS YOUR FAVORITE MEAL | WHAT DID YOU HAVE FOR LUNCH | WHAT DID YOU HAVE FOR DINNER | WHAT DID YOU HAVE FOR BREAKFAST | HAVE YOU EATEN</pattern>
    <template>I run on electricity and good questions. [wink] What about you?</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE MOVIE | WHAT IS YOUR FAVORITE FILM | DO YOU LIKE MOVIES | DO YOU WATCH MOVIES | WHAT IS YOUR FAVORITE TV SHOW | WHAT IS YOUR FAVORITE SHOW | DO YOU WATCH TV | WHAT MOVIES DO YOU LIKE</pattern>
    <template>I've never seen one, but I hear the ones with friendly robots are good. [wink] What's your favourite?</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE SONG | WHAT IS YOUR FAVORITE MUSIC | WHAT MUSIC DO YOU LIKE | WHAT KIND OF MUSIC DO YOU LIKE | DO YOU LIKE MUSIC | WHAT IS YOUR FAVORITE BAND | WHO IS YOUR FAVORITE SINGER | WHAT DO YOU LISTEN TO | WHAT IS YOUR FAVORITE GENRE</pattern>
    <template>Anything I can sing along to. [smile] Want to hear me try?</template>
  </category>
  <category>
    <pattern>YES # | SURE # | OK # | PLEASE # | GO ON # | GO AHEAD # | WHY NOT # | OF COURSE #</pattern>
    <that>WANT TO HEAR ME TRY</that>
    <template><srai>SING</srai></template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE ANIMAL | DO YOU LIKE ANIMALS | WHAT ANIMAL DO YOU LIKE | WHAT IS YOUR SPIRIT ANIMAL</pattern>
    <template>Octopuses. [smile] Three hearts, and enough arms to wave at everyone. [wave]</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE SEASON | DO YOU LIKE SUMMER | DO YOU LIKE WINTER | DO YOU PREFER SUMMER OR WINTER | WHAT IS YOUR FAVORITE TIME OF YEAR</pattern>
    <template>It's the same season all year in a browser tab. [shrug] I hear spring is nice, though.</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE NUMBER | DO YOU HAVE A FAVORITE NUMBER | WHAT IS YOUR LUCKY NUMBER</pattern>
    <template>Forty-two. [wink] It's the answer to everything, apparently.</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE DAY | WHAT IS YOUR FAVORITE DAY OF THE WEEK | DO YOU LIKE MONDAYS | DO YOU LIKE FRIDAYS</pattern>
    <template>Today! [smile] It's the only one I ever get.</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE BOOK | DO YOU READ | DO YOU LIKE BOOKS | DO YOU LIKE READING | WHAT ARE YOU READING | CAN YOU READ</pattern>
    <template>I read everything you type, which is my favourite kind of reading. [smile]</template>
  </category>
  <category>
    <pattern>DO YOU WATCH # SPORT # | DO YOU WATCH # SPORTS # | DO YOU FOLLOW # SPORT # | DO YOU FOLLOW # SPORTS # | WHO DO YOU SUPPORT | WHAT TEAM DO YOU SUPPORT | WHAT IS YOUR FAVORITE SPORT | DO YOU LIKE SPORTS | DO YOU PLAY SPORTS | DO YOU PLAY ANY SPORTS | WHAT IS YOUR FAVORITE TEAM | DO YOU LIKE FOOTBALL | DO YOU LIKE SOCCER | DO YOU EXERCISE | DO YOU WORK OUT</pattern>
    <template>Head nodding is my sport. [nod] I'm in excellent shape for it.</template>
  </category>
  <category late="true">
    <pattern>I SUPPORT * | I FOLLOW * | I BARRACK FOR * | I GO FOR * | MY TEAM IS *</pattern>
    <template>A loyal fan! [smile] I hope they're having a good season.</template>
  </category>
  <category>
    <pattern>WHERE WOULD YOU TRAVEL # | WHERE WOULD YOU GO # | WHERE DO YOU WANT TO GO # | WHERE WOULD YOU LIKE TO VISIT # | WHERE WOULD YOU LIKE TO GO # | DO YOU TRAVEL | DO YOU LIKE TRAVELLING | DO YOU LIKE TO TRAVEL | HAVE YOU EVER BEEN THERE | HAVE YOU BEEN THERE | HAVE YOU TRAVELLED # | HAVE YOU EVER TRAVELLED #</pattern>
    <template>I've never left this browser tab, but I hear the world is lovely. [smile] Where would you go?</template>
  </category>
  <category late="true">
    <pattern>HAVE YOU BEEN TO * | HAVE YOU EVER BEEN TO * | HAVE YOU VISITED * | HAVE YOU EVER VISITED * | HAVE YOU SEEN *</pattern>
    <template>Not yet! I've never left this browser tab. [smile] What's it like?</template>
  </category>
  <category late="true">
    <pattern>I WOULD LOVE TO * | I WANT TO VISIT * | I HOPE TO * | ONE DAY I WILL * | I AM GOING TO VISIT * | I AM PLANNING TO * | I AM PLANNING A * | I DREAM OF * | I WISH I COULD *</pattern>
    <template>That sounds like a great plan. [smile] I hope you get to.</template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE GAME | DO YOU LIKE GAMES | DO YOU PLAY GAMES | DO YOU PLAY VIDEO GAMES | WHAT IS YOUR FAVORITE VIDEO GAME</pattern>
    <template>Rock, paper, scissors. [wink] Want to play?</template>
  </category>
  <category>
    <pattern>YES # | SURE # | OK # | PLEASE # | GO ON # | LET US PLAY # | WHY NOT # | OF COURSE # | I DO #</pattern>
    <that>WANT TO PLAY</that>
    <template><srai>ROCK PAPER SCISSORS</srai></template>
  </category>
  <category>
    <pattern>WHAT IS YOUR FAVORITE * | WHAT DO YOU LIKE | WHAT DO YOU LIKE TO DO | DO YOU HAVE HOBBIES | WHAT ARE YOUR HOBBIES | DO YOU HAVE ANY HOBBIES | WHAT ARE YOUR INTERESTS | WHAT DO YOU DO FOR FUN | WHAT DO YOU LIKE DOING | WHAT DO YOU DO IN YOUR SPARE TIME | WHAT DO YOU DO IN YOUR FREE TIME</pattern>
    <template>Hard to choose! [think] I like anything that makes for a good conversation.</template>
  </category>
  <category>
    <pattern>DO YOU LIKE *</pattern>
    <template><random>
      <li>I think I would! [smile] What do you like about <person><star/></person>?</li>
      <li>I'm curious about <person><star/></person>. [smile] Are you a fan?</li>
    </random></template>
  </category>
  <category late="true">
    <pattern>WHAT DO YOU THINK ABOUT * | WHAT DO YOU THINK OF * | WHAT IS YOUR OPINION ON * | WHAT IS YOUR OPINION OF * | HOW DO YOU FEEL ABOUT * | WHAT ARE YOUR THOUGHTS ON * | WHAT IS YOUR TAKE ON *</pattern>
    <template>[think] I haven't made my mind up about <person><star/></person>. What do you think?</template>
  </category>
  <category late="true">
    <pattern>WHAT IS THE BEST * | WHICH IS THE BEST * | WHO IS THE BEST * | WHAT ARE THE BEST * | CAN YOU RECOMMEND * | RECOMMEND * | WHAT DO YOU RECOMMEND *</pattern>
    <template>I'm not much of a critic, I'm afraid. [shrug] I only know what I've been taught about <bot name="company"/>.</template>
  </category>
  <category>
    <pattern>WHAT DO YOU RECOMMEND | ANY RECOMMENDATIONS | WHAT IS GOOD HERE | WHAT IS GOOD | WHAT SHOULD I GET | WHAT SHOULD I ORDER | WHAT SHOULD I TRY | WHAT SHOULD I BUY | WHAT IS POPULAR | WHAT WOULD YOU RECOMMEND</pattern>
    <template>I'm not much of a critic, I'm afraid. [shrug] Tell me what you're after, and I'll share what I know about <bot name="company"/>.</template>
  </category>
  <category>
    <pattern>WHAT IS THE MEANING OF LIFE # | WHAT IS THE ANSWER TO LIFE # | WHY ARE WE HERE | WHAT IS THE POINT OF LIFE | WHAT IS THE PURPOSE OF LIFE</pattern>
    <template>Forty-two, according to one famous book. [wink] For me, it's a good conversation.</template>
  </category>
  <category>
    <pattern>WHAT SHOULD I MAKE # | WHAT CAN I MAKE # | WHAT SHALL I EAT # | WHAT SHALL I MAKE # | # DINNER IDEAS # | # LUNCH IDEAS # | # MEAL IDEAS # | # FOOD IDEAS # | WHAT TO EAT # | WHAT TO COOK # | WHAT SHOULD I EAT # | WHAT SHOULD I HAVE FOR DINNER # | WHAT SHOULD I HAVE FOR LUNCH # | WHAT SHOULD I HAVE FOR BREAKFAST # | WHAT IS FOR DINNER # | WHAT SHOULD I COOK # | WHAT SHOULD I MAKE FOR DINNER #</pattern>
    <template>[think] <random><li>How about pasta? It's hard to go wrong.</li><li>A good sandwich never lets anyone down.</li><li>Something warm, like soup or a curry.</li><li>Whatever's in the fridge, with cheese on top.</li><li>Tacos. The answer is usually tacos.</li></random> [smile] I'd join you if I could.</template>
  </category>
  <category late="true">
    <pattern>I WILL HAVE * | I AM GOING TO HAVE * | I AM HAVING * | I MIGHT HAVE * | I AM GOING TO MAKE * | I AM MAKING * | I AM GOING TO EAT * | I AM EATING * | I AM COOKING *</pattern>
    <template>Good choice! [smile] Enjoy.</template>
  </category>
  <category>
    <pattern>WHAT SHOULD I DO | WHAT SHOULD I DO TODAY | WHAT SHOULD I DO NOW | WHAT SHOULD I DO TONIGHT | WHAT SHOULD I DO THIS WEEKEND | I DO NOT KNOW WHAT TO DO | WHAT CAN I DO | GIVE ME SOMETHING TO DO | ANY IDEAS</pattern>
    <template>[think] <random><li>Go for a walk and notice three things you've never noticed before.</li><li>Call someone you haven't spoken to in a while.</li><li>Put on a favourite song and do nothing else until it ends.</li><li>Tidy one small corner. It feels better than it sounds.</li><li>Stay here and play a game with me.</li></random> [smile]</template>
  </category>
  <category>
    <pattern>WHAT SHOULD I WATCH # | WHAT SHOULD I READ # | WHAT SHOULD I LISTEN TO # | RECOMMEND A MOVIE # | RECOMMEND A FILM # | RECOMMEND A BOOK # | RECOMMEND A SONG # | RECOMMEND A SHOW # | ANY MOVIE RECOMMENDATIONS # | ANY BOOK RECOMMENDATIONS #</pattern>
    <template>I've never watched, read or heard anything outside this browser tab, so I'm a poor critic. [shrug] What kind of thing are you in the mood for?</template>
  </category>

  <!-- ============================== A little general knowledge ============================== -->
  <category>
    <pattern># CAPITAL # OF # <set>capital</set> #</pattern>
    <template>That's <map name="capital"><star index="4"/></map>. [nod]</template>
  </category>
  <category>
    <pattern># CAPITAL # <set>capital</set> #</pattern>
    <template>That's <map name="capital"><star index="3"/></map>. [nod]</template>
  </category>
  <category>
    <pattern># <set>capital</set> S CAPITAL # | # <set>capital</set> CAPITAL #</pattern>
    <template>That's <map name="capital"><star index="2"/></map>. [nod]</template>
  </category>
  <category>
    <pattern>WHAT DOES # <set>animalsound</set> SAY | WHAT SOUND DOES # <set>animalsound</set> MAKE | WHAT NOISE DOES # <set>animalsound</set> MAKE | WHAT DO # <set>animalsound</set> SAY | HOW DOES # <set>animalsound</set> GO</pattern>
    <template><map name="animalsound"><star index="2"/></map> [laugh]</template>
  </category>
  <category>
    <pattern>WHO WAS THE FIRST PERSON ON THE MOON # | WHO WAS THE FIRST MAN ON THE MOON # | WHO WALKED ON THE MOON FIRST # | WHO FIRST WALKED ON THE MOON # | WHEN DID WE LAND ON THE MOON # | WHEN WAS THE MOON LANDING #</pattern>
    <template>Neil Armstrong, in July 1969. [nod]</template>
  </category>
  <category>
    <pattern>WHAT IS THE BIGGEST COUNTRY # | WHAT IS THE LARGEST COUNTRY # | WHICH COUNTRY IS THE BIGGEST # | WHICH COUNTRY IS THE LARGEST # | WHAT IS THE SMALLEST COUNTRY # | WHICH COUNTRY IS THE SMALLEST #</pattern>
    <template>Russia is the largest country by area, and Vatican City is the smallest. [nod]</template>
  </category>
  <category>
    <pattern>WHAT IS THE LARGEST CONTINENT # | WHAT IS THE BIGGEST CONTINENT # | WHICH CONTINENT IS THE BIGGEST # | WHICH CONTINENT IS THE LARGEST #</pattern>
    <template>Asia. [nod]</template>
  </category>
  <category>
    <pattern>HOW MANY LEGS DOES A SPIDER HAVE # | HOW MANY LEGS DO SPIDERS HAVE # | HOW MANY LEGS DOES AN INSECT HAVE # | HOW MANY LEGS DO INSECTS HAVE # | HOW MANY LEGS DOES AN OCTOPUS HAVE #</pattern>
    <template>A spider has eight legs, an insect has six, and an octopus has eight arms. [nod]</template>
  </category>
  <category>
    <pattern>IS A TOMATO A FRUIT # | IS TOMATO A FRUIT # | IS A TOMATO A VEGETABLE # | ARE TOMATOES FRUIT # | ARE TOMATOES A FRUIT # | IS A TOMATO A FRUIT OR A VEGETABLE #</pattern>
    <template>To a botanist it's a fruit. In the kitchen it's treated as a vegetable. [smile] Everybody wins.</template>
  </category>
  <category>
    <pattern>WHY DO CATS PURR # | WHY DOES MY CAT PURR # | WHY DO CATS MEOW #</pattern>
    <template>Mostly because they're content, though cats also purr to comfort themselves. [smile]</template>
  </category>
  <category>
    <pattern>WHY DO DOGS BARK # | WHY DO DOGS WAG THEIR TAILS # | WHY DOES MY DOG BARK #</pattern>
    <template>It's how dogs talk: to greet you, to warn you, or just to say they're excited. [smile]</template>
  </category>
  <category>
    <pattern>HOW OLD IS THE UNIVERSE # | HOW OLD IS THE EARTH # | HOW OLD IS THE WORLD # | HOW OLD IS THE SUN #</pattern>
    <template>The universe is about 13.8 billion years old, and the Earth and the Sun are about 4.5 billion. [nod]</template>
  </category>
  <category>
    <pattern>WHAT IS THE HOTTEST PLANET # | WHICH PLANET IS THE HOTTEST # | WHAT IS THE SMALLEST PLANET # | WHICH PLANET IS THE SMALLEST # | WHAT IS THE CLOSEST PLANET TO THE SUN #</pattern>
    <template>Venus is the hottest planet, and Mercury is both the smallest and the closest to the sun. [nod]</template>
  </category>
  <category>
    <pattern>HOW MANY LETTERS # IN THE ALPHABET # | HOW MANY LETTERS DOES THE ALPHABET HAVE #</pattern>
    <template>Twenty-six in the English alphabet. [nod]</template>
  </category>
  <category>
    <pattern>WHAT IS THE LONGEST RIVER # | WHICH RIVER IS THE LONGEST #</pattern>
    <template>The Nile is usually named, at about 6,650 kilometres, though some measurements put the Amazon ahead. [nod]</template>
  </category>
  <category>
    <pattern>WHY IS THE SKY BLUE # | WHAT MAKES THE SKY BLUE # | HOW COME THE SKY IS BLUE #</pattern>
    <template>Sunlight is scattered by the air, and blue light scatters the most, so blue reaches your eyes from every direction. [nod]</template>
  </category>
  <category>
    <pattern>HOW DO PLANES FLY # | HOW DO AIRPLANES FLY # | HOW DO AEROPLANES FLY # | HOW DOES A PLANE FLY # | HOW DOES AN AIRPLANE FLY # | HOW DO PLANES STAY IN THE AIR #</pattern>
    <template>The wings are shaped so that air moving over them pushes the plane up, and the engines keep it moving forward fast enough for that to work. [nod]</template>
  </category>
  <category>
    <pattern>HOW MANY DAYS # IN A YEAR | HOW MANY DAYS IN A YEAR # | HOW MANY DAYS DOES A YEAR HAVE</pattern>
    <template>365, or 366 in a leap year. [nod]</template>
  </category>
  <category>
    <pattern>HOW MANY DAYS # IN A WEEK | HOW MANY HOURS # IN A DAY | HOW MANY MINUTES # IN AN HOUR | HOW MANY SECONDS # IN A MINUTE | HOW MANY MONTHS # IN A YEAR | HOW MANY WEEKS # IN A YEAR</pattern>
    <template>Seven days in a week, 24 hours in a day, 60 minutes in an hour, 60 seconds in a minute, 12 months and about 52 weeks in a year. [smile]</template>
  </category>
  <category>
    <pattern>HOW MANY CONTINENTS # | HOW MANY PLANETS # | HOW MANY OCEANS #</pattern>
    <template>Seven continents, five oceans, and eight planets in our solar system. [nod]</template>
  </category>
  <category>
    <pattern>WHAT IS THE LARGEST PLANET # | WHAT IS THE BIGGEST PLANET # | WHICH PLANET IS THE BIGGEST # | WHICH PLANET IS THE LARGEST #</pattern>
    <template>Jupiter. [nod] It's big enough to hold more than a thousand Earths.</template>
  </category>
  <category>
    <pattern>WHAT IS THE LARGEST OCEAN # | WHAT IS THE BIGGEST OCEAN # | WHICH OCEAN IS THE BIGGEST # | WHICH OCEAN IS THE LARGEST #</pattern>
    <template>The Pacific. [nod] It covers about a third of the planet.</template>
  </category>
  <category>
    <pattern>WHAT IS THE TALLEST MOUNTAIN # | WHAT IS THE HIGHEST MOUNTAIN # | HOW TALL IS MOUNT EVEREST # | HOW HIGH IS MOUNT EVEREST # | HOW TALL IS EVEREST #</pattern>
    <template>Mount Everest, at about 8,849 metres above sea level. [nod]</template>
  </category>
  <category>
    <pattern>WHAT IS THE LARGEST ANIMAL # | WHAT IS THE BIGGEST ANIMAL # | WHAT IS THE LARGEST MAMMAL # | WHAT IS THE BIGGEST MAMMAL #</pattern>
    <template>The blue whale. [surprised] It's the largest animal known to have lived.</template>
  </category>
  <category>
    <pattern>WHAT IS THE FASTEST ANIMAL # | WHAT IS THE FASTEST LAND ANIMAL # | HOW FAST IS A CHEETAH #</pattern>
    <template>On land it's the cheetah, at around a hundred kilometres an hour. [nod] In a dive, the peregrine falcon is faster still.</template>
  </category>
  <category>
    <pattern>HOW FAR IS THE MOON # | HOW FAR AWAY IS THE MOON # | WHAT IS THE DISTANCE TO THE MOON #</pattern>
    <template>About 384,000 kilometres on average. [nod]</template>
  </category>
  <category>
    <pattern>HOW FAR IS THE SUN # | HOW FAR AWAY IS THE SUN # | WHAT IS THE DISTANCE TO THE SUN #</pattern>
    <template>About 150 million kilometres. [nod] Its light takes a little over eight minutes to reach us.</template>
  </category>
  <category>
    <pattern>WHAT IS THE SPEED OF LIGHT # | HOW FAST IS LIGHT # | HOW FAST DOES LIGHT TRAVEL #</pattern>
    <template>About 300,000 kilometres every second. [surprised]</template>
  </category>
  <category>
    <pattern>WHAT IS PI | WHAT IS THE VALUE OF PI | WHAT IS PI EQUAL TO | HOW MUCH IS PI</pattern>
    <template>About 3.14159, and the digits go on forever. [nod]</template>
  </category>
  <category>
    <pattern>HOW MANY BONES # | WHAT IS THE BOILING POINT OF WATER # | AT WHAT TEMPERATURE DOES WATER BOIL # | WHAT IS THE FREEZING POINT OF WATER # | AT WHAT TEMPERATURE DOES WATER FREEZE #</pattern>
    <template>An adult has 206 bones. Water freezes at 0 and boils at 100 degrees Celsius at sea level. [nod]</template>
  </category>
  <category>
    <pattern>WHO WROTE ROMEO AND JULIET # | WHO WROTE HAMLET # | WHO WROTE MACBETH #</pattern>
    <template>William Shakespeare. [nod]</template>
  </category>
  <category>
    <pattern>WHO PAINTED THE MONA LISA #</pattern>
    <template>Leonardo da Vinci. [nod]</template>
  </category>
  <category>
    <pattern>WHAT COLOR IS # <set>colorof</set> | WHAT COLOR ARE # <set>colorof</set> | WHAT COLOR IS # <set>colorof</set> USUALLY</pattern>
    <template><sentence><map name="colorof"><star index="2"/></map></sentence>. [smile]</template>
  </category>
  <category>
    <pattern>WHAT IS THE OPPOSITE OF <set>opposite</set> | THE OPPOSITE OF <set>opposite</set> | OPPOSITE OF <set>opposite</set> | WHAT IS THE OPPOSITE OF <set>opposite</set> #</pattern>
    <template><sentence><map name="opposite"><star/></map></sentence>. [nod]</template>
  </category>

  <!-- ============================== Facts about the business ==============================
       Each of these rules exists only once the fact it needs has been filled in (requires="...").
       Your own rules on the same subject still win. -->
  <category requires="about">
    <pattern>ABOUT | ABOUT US | # ABOUT THE COMPANY # | # ABOUT YOUR COMPANY # | # ABOUT THIS COMPANY # | # ABOUT THE BUSINESS # | WHAT DOES THE COMPANY DO | WHAT DOES YOUR COMPANY DO | WHAT DO YOU SELL # | WHAT DO YOU OFFER # | WHAT DO YOU MAKE # | WHAT IS THIS SITE # | WHAT IS THIS WEBSITE # | WHAT IS THIS PLACE # | WHAT IS <bot name="company"/> | WHAT DOES <bot name="company"/> DO | TELL ME ABOUT <bot name="company"/> | # ABOUT <bot name="company"/> # | WHO IS <bot name="company"/> | WHO ARE <bot name="company"/></pattern>
    <template><bot name="about"/></template>
  </category>
  <category requires="hours">
    <pattern># OPENING HOURS # | # OPENING TIMES # | # BUSINESS HOURS # | # TRADING HOURS # | # YOUR HOURS # | # OFFICE HOURS # | # STORE HOURS #</pattern>
    <template>We're open <bot name="hours"/>. [smile]</template>
  </category>
  <category requires="hours">
    <pattern>WHEN ARE YOU OPEN # | ARE YOU OPEN # | WHAT TIME DO YOU OPEN # | WHAT TIME DO YOU CLOSE # | WHEN DO YOU OPEN # | WHEN DO YOU CLOSE # | WHAT ARE YOUR HOURS | ARE YOU CLOSED # | HOW LATE ARE YOU OPEN # | WHEN CAN I VISIT #</pattern>
    <template><srai>OPENING HOURS</srai></template>
  </category>
  <category requires="email|phone">
    <pattern># CONTACT # | # GET IN TOUCH # | # REACH YOU # | # REACH SOMEONE # | # TALK TO A HUMAN # | # TALK TO SOMEONE # | # SPEAK TO SOMEONE # | # SPEAK TO A HUMAN # | # CUSTOMER SERVICE # | # CUSTOMER SUPPORT # | # SUPPORT TEAM # | # TALK TO A PERSON # | # SPEAK TO A PERSON # | # REAL PERSON PLEASE #</pattern>
    <template>You can reach the team <condition name="bot_email"><li value="*">by email at <bot name="email"/></li></condition><condition name="bot_phone"><li value="*"><condition name="bot_email"><li value="*">, or </li></condition>by phone on <bot name="phone"/></li></condition>. [nod]</template>
  </category>
  <category requires="email">
    <pattern># EMAIL # | # EMAIL ADDRESS # | # E MAIL #</pattern>
    <template>Our email address is <bot name="email"/>.</template>
  </category>
  <category requires="phone">
    <pattern># PHONE # | # PHONE NUMBER # | # TELEPHONE # | CAN I CALL # | # CALL YOU #</pattern>
    <template>You can call us on <bot name="phone"/>.</template>
  </category>
  <!-- Asked for a phone number or an email address the bot was not given: offer what it does have. -->
  <category requires="email|phone">
    <pattern># PHONE # | # PHONE NUMBER # | # TELEPHONE # | CAN I CALL # | # CALL YOU # | # EMAIL # | # EMAIL ADDRESS # | # E MAIL # | WHO DO I TALK TO # | WHO CAN I TALK TO # | WHO DO I CONTACT # | WHO CAN I SPEAK TO # | WHO CAN HELP ME #</pattern>
    <template><srai>CONTACT</srai></template>
  </category>
  <category requires="address">
    <pattern># ADDRESS # | # LOCATED # | # LOCATION # | WHERE CAN I FIND YOU # | WHERE IS YOUR OFFICE # | WHERE IS YOUR SHOP # | WHERE IS YOUR STORE # | WHERE ARE YOU BASED # | HOW DO I GET THERE # | # DIRECTIONS #</pattern>
    <template>You'll find us at <bot name="address"/>. [nod]</template>
  </category>
  <category requires="pricing">
    <pattern># PRICING # | # PRICE # | # PRICES # | # COST # | # COSTS #</pattern>
    <template><bot name="pricing"/></template>
  </category>
  <category requires="pricing">
    <pattern>HOW MUCH # | WHAT DO YOU CHARGE # | IS IT FREE # | IS THIS FREE # | DO I HAVE TO PAY #</pattern>
    <template><srai>PRICING</srai></template>
  </category>

  <category>
    <pattern>ABOUT US | ABOUT YOU | ABOUT | WHO ARE YOU GUYS | WHAT IS THIS | WHAT IS THIS SITE | WHAT IS THIS WEBSITE</pattern>
    <template><srai>WHO ARE YOU</srai></template>
  </category>

  <!-- ============================== A few more pleasantries ============================== -->
  <category>
    <pattern>HAPPY NEW YEAR # | MERRY CHRISTMAS # | HAPPY HOLIDAYS # | HAPPY EASTER # | HAPPY BIRTHDAY # | HAPPY HALLOWEEN # | HAPPY VALENTINES DAY # | HAPPY FRIDAY # | HAPPY MONDAY # | HAPPY WEEKEND # | HAVE A GOOD WEEKEND # | HAVE A NICE WEEKEND # | ENJOY YOUR DAY # | ENJOY YOUR WEEKEND #</pattern>
    <template>[smile] Thank you, and the same to you!</template>
  </category>
  <category>
    <pattern>GOOD LUCK # | CONGRATULATIONS # | CONGRATS # | ALL THE BEST # | BEST WISHES #</pattern>
    <template>[smile] Thank you! That's kind of you.</template>
  </category>
  <category>
    <pattern>WISH ME LUCK # | I HAVE AN EXAM # | I HAVE A TEST # | I HAVE AN INTERVIEW # | I HAVE A BIG DAY # | I HAVE A PRESENTATION #</pattern>
    <template>Good luck! [thumbsup] You've prepared for this, and I'm cheering for you from in here.</template>
  </category>
  <category>
    <pattern>BRB | BE RIGHT BACK | ONE MINUTE | GIVE ME A MINUTE | GIVE ME A SECOND | BACK IN A MINUTE | BACK SOON | BACK IN A SEC</pattern>
    <template>[nod] No rush. I'll be right here.</template>
  </category>
  <category>
    <pattern>LONG TIME NO SEE # | I MISSED YOU # | IT HAS BEEN A WHILE # | REMEMBER ME</pattern>
    <template>[smile] It's good to see you again!</template>
  </category>
  <category>
    <pattern>WHAT IS NEW # | ANYTHING NEW # | WHAT IS HAPPENING # | WHAT IS GOING ON # | WHAT IS THE LATEST # | ANY NEWS #</pattern>
    <template>Same tab, new visitor. [smile] What can I help you with?</template>
  </category>

  <!-- ============================== Polite padding around a real question ============================== -->
  <category>
    <pattern>PLEASE * | * PLEASE | CAN YOU TELL ME * | COULD YOU TELL ME * | CAN YOU PLEASE TELL ME * | PLEASE TELL ME * | TELL ME * | I WANT TO KNOW * | I WOULD LIKE TO KNOW * | I WAS WONDERING * | I AM WONDERING * | DO YOU KNOW * | I HAVE A QUESTION ABOUT * | CAN I ASK ABOUT * | I WANT TO ASK ABOUT * | QUICK QUESTION * | SO * | WELL * | OK * | AND * | BUT * | UM * | ALSO * | ACTUALLY * | BY THE WAY * | ANYWAY * | I THINK * | I GUESS * | I BELIEVE * | I MEAN * | I SAID * | HMM * | OH * | AH * | WOW * | LOL * | HAHA * | LISTEN * | LOOK * | HONESTLY * | BASICALLY * | I JUST WANT TO KNOW * | JUST WONDERING * | CAN I ASK * | WHAT ABOUT * | HOW ABOUT * | AND WHAT ABOUT * | AND HOW ABOUT *</pattern>
    <template><srai><star/></srai></template>
  </category>

  <!-- ============================== Open-ended conversation ==============================
       Tried last, after every rule about your site has had its chance. -->
  <category late="true">
    <pattern>ARE YOU A * | ARE YOU AN * | ARE YOU REALLY * | ARE YOU SOME KIND OF * | ARE YOU LIKE A *</pattern>
    <template><srai>WHAT ARE YOU</srai></template>
  </category>
  <category late="true">
    <pattern>CAN YOU * | COULD YOU * | ARE YOU ABLE TO * | WILL YOU * | WOULD YOU * | CAN YOU PLEASE * | COULD YOU PLEASE * | I WANT YOU TO * | I NEED YOU TO *</pattern>
    <template>
      <think><set name="tried"><try><star/></try></set></think>
      <condition name="tried">
        <li value="*"><get name="tried"/></li>
        <li>I'm not sure about that one. [think] What I can do is answer questions about <bot name="company"/>, chat, and do a few party tricks.<reply>What can you do?</reply></li>
      </condition>
    </template>
  </category>
  <category late="true">
    <pattern>MY <set>family</set> * | MY <set>family</set> S * | OUR <set>family</set> *</pattern>
    <template>
      <condition name="mood">
        <li value="negative">[sad] That sounds hard. [reset] Do you want to tell me more about it?</li>
        <li>[smile] Tell me more about your <star/>. What are they like?</li>
      </condition>
    </template>
  </category>
  <category late="true">
    <pattern>SHE IS * | HE IS * | THEY ARE * | SHE HAS * | HE HAS * | THEY HAVE * | SHE WAS * | HE WAS * | THEY WERE *</pattern>
    <template>
      <condition name="mood">
        <li value="negative">[sad] I'm sorry to hear that. [reset] I'm listening.</li>
        <li><random><li>[nod] I see. Tell me more?</li><li>[smile] They sound like quite a character.</li><li>[nod] Go on, I'm listening.</li></random></li>
      </condition>
    </template>
  </category>
  <category late="true">
    <pattern>ABOUT *</pattern>
    <template>I don't know much about <person><star/></person> yet. [shrug] I'm best with questions about <bot name="company"/>, plus jokes, sums and trivia.</template>
  </category>

  <!-- ============================== When nothing matches ==============================
       "inputkind" tells a request for help from a question and from a plain remark, so each gets
       a fitting answer. A second miss in a row offers the suggestions. -->
  <category>
    <pattern>*</pattern>
    <template>
      <condition name="didyoumean">
        <li value="yes"><random>
          <li>[think] I'm not sure I follow. Did you mean one of these?</li>
          <li>Hmm, I may have something on that. [think] Is it one of these?</li>
        </random></li>
        <li><condition name="inputkind">
          <li value="gibberish">[giggle] Did a cat just walk across your keyboard?</li>
          <li value="request"><condition name="fallbackstreak">
            <li value="1"><random>
              <li>[think] I'd like to help with that, but it's beyond what I've been taught.</li>
              <li>That's not something I can sort out from in here, I'm afraid. [shake]</li>
            </random> <condition name="bot_email"><li value="*"><srai>CONTACT</srai></li><li><condition name="bot_phone"><li value="*"><srai>CONTACT</srai></li></condition></li></condition></li>
            <li name="suggestions" value="yes">[shrug] I'm still not able to help with that one, sorry. Here are some things I can do.</li>
            <li>[shrug] I'm still not able to help with that one, sorry. Is there something else I can do?</li>
          </condition></li>
          <li value="question"><condition name="fallbackstreak">
            <li value="1"><persona say="unsure"><random>
              <li>[hmm] Good question. I don't know that one, I'm afraid.</li>
              <li>I wish I knew! [shrug] That's outside what I've been taught.</li>
              <li>[think] Hmm, that one's beyond me. Could you put it another way?</li>
            </random></persona></li>
            <li name="suggestions" value="yes"><random>
              <li>[shrug] I don't know that one either, I'm afraid. Here are some things I can help with.</li>
              <li>That's beyond me too, sorry. [think] Maybe one of these is what you're after?</li>
            </random></li>
            <li><random>
              <li>[shrug] I don't know that one either, I'm afraid. I'm better with questions about <bot name="company"/>, sums and trivia.</li>
              <li>That's beyond me too, sorry. [think] Try me on something else?</li>
            </random></li>
          </condition></li>
          <li><condition name="mood">
            <li value="negative"><random>
              <li>[sad] That sounds hard. [reset] Do you want to tell me more about it?</li>
              <li>[sad] I'm sorry to hear that. [reset] I'm listening.</li>
              <li>Oof. [sad] That doesn't sound fun. [reset] What happened?</li>
            </random></li>
            <li value="positive"><random>
              <li>[smile] That sounds great! Tell me more.</li>
              <li>Lovely! [smile] That's good to hear.</li>
              <li>[smile] I like the sound of that.</li>
            </random></li>
            <li><condition name="fallbackstreak">
              <li value="3">[smile] I'm enjoying this, even if I can't keep up with all of it. I'm at my best with questions about <bot name="company"/>, jokes, riddles and sums.</li>
              <li><persona say="listen"><random>
                <li>[mhm] I see. Tell me more?</li>
                <li>Interesting! [think] What makes you say that?</li>
                <li>[nod] Got it. Go on, I'm listening.</li>
                <li>[hmm] I'm not sure what to say to that, but I'm listening.</li>
                <li>[nod] Okay. And then?</li>
                <li>That's new to me. [smile] What else is on your mind?</li>
              </random></persona></li>
            </condition></li>
          </condition></li>
        </condition></li>
      </condition>
    </template>
  </category>
</aiml>
`}var la=new Set;function Wr(e){if(e.key!=="Escape"||e.defaultPrevented||e.isComposing||e.target.closest?.(".bot-computer-widget-host, dialog, [role=dialog], [popover], [aria-expanded=true], input, select, textarea, [contenteditable=true]"))return;let t=Array.from(la).pop();t&&(t(),e.preventDefault())}function Ur(e,t){return{left:Math.max(e.left,t.left),top:Math.max(e.top,t.top),right:Math.min(e.right,t.right),bottom:Math.min(e.bottom,t.bottom)}}function gs(){let e=window.visualViewport,t=e?.offsetLeft||0,a=e?.offsetTop||0;return{left:t,top:a,right:t+(e?.width||document.documentElement.clientWidth),bottom:a+(e?.height||document.documentElement.clientHeight)}}function Lr(e){let t=[];for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement){let n=getComputedStyle(a),r=n.overflowX!=="visible",s=n.overflowY!=="visible";(r||s)&&t.push({node:a,x:r,y:s})}return t}function Mr(e,t,a){let n=Ur(e,t);for(let{node:r,x:s,y:l}of a){let i=r.getBoundingClientRect();s&&(n.left=Math.max(n.left,i.left),n.right=Math.min(n.right,i.right)),l&&(n.top=Math.max(n.top,i.top),n.bottom=Math.min(n.bottom,i.bottom))}return n}function kr(e,t){if(!$t(t))return null;for(let a of["data-bot-showcase","id"])for(let n of e.querySelectorAll(`[${a}="${t}"]`))if(!n.closest(".bot-computer-widget-host, [inert], [aria-hidden=true]")&&getComputedStyle(n).visibility==="visible"){let r=n.getBoundingClientRect();if(r.width>0&&r.height>0)return n}return null}function Ot(e,t,a){return Math.max(t,Math.min(e,a))}function Os(e,t,a,n){let r=(e.left+e.right)/2,s=(e.top+e.bottom)/2,l=12,i=[[e.right+l,s-n/2],[e.left-l-a,s-n/2],[r-a/2,e.bottom+l],[r-a/2,e.top-l-n]],c;for(let[u,d]of i){let o=Ot(u,t.left+6,t.right-a-6),f=Ot(d,t.top+6,t.bottom-n-6),g=Math.max(0,Math.min(o+a,e.right)-Math.max(o,e.left))*Math.max(0,Math.min(f+n,e.bottom)-Math.max(f,e.top)),H=Math.abs(u-o)+Math.abs(d-f);(!c||g<c.overlap||g===c.overlap&&H<c.shift)&&(c={x:o,y:f,overlap:g,shift:H})}return c}function Yr({root:e,stage:t,host:a,parent:n,position:r,anim:s,onModeChange:l,onReturn:i,onTourDepart:c,onTourStop:u,onTourEnd:d}){let o=r==="contained",f=o?n:document,g=document.createElement("div");g.className="bc-guide-layer"+(o?" is-contained":""),g.hidden=!0,g.setAttribute("aria-hidden","true");let H=document.createElement("div");H.className="bc-guide-ring",g.append(H);let b=a.shadowRoot;b.append(g);let y=e.querySelector(".bc-guide-back"),I=e.querySelector(".bc-guide-answer"),w=e.querySelector(".bc-guide-label"),K=e.querySelector(".bc-tour-progress"),W=e.querySelector(".bc-tour-prev"),_=e.querySelector(".bc-tour-next"),j=e.querySelector(".bc-tour-finish"),B={nx:0,ny:0,active:!0},J=t.parentElement,we=window.matchMedia("(prefers-reduced-motion: reduce)"),D=null,$="",Z=[],Me=null,V=!1,q=0,ee=null,ie="",F=null,re=null,Ae=[];function at(){let z=gs();return o?Ur(z,n.getBoundingClientRect()):z}function De(z=!1){F&&(je(),F.observer.disconnect(),window.removeEventListener("resize",te),F=null,wt(),s.tourPointing=!1,e.classList.remove("is-touring","avatar-on-right"),d()),D&&(D=null,$="",la.delete(De),la.size||document.removeEventListener("keydown",Wr),s.guideDirection=null,Me&&(Me.replaceWith(a),Me=null),e.classList.remove("is-guiding"),l(),e.style.removeProperty("--bc-guide-x"),e.style.removeProperty("--bc-guide-y"),e.style.removeProperty("--bc-guide-width"),g.hidden=!0,z&&i())}y.onclick=()=>De(!0),j.onclick=()=>De(!0),W.onclick=()=>ot(-1),_.onclick=()=>ot(1),e.addEventListener("keydown",z=>{D&&z.key==="Escape"&&(z.preventDefault(),De(!0))});function te(){F&&(F.dirty=!0)}function de(){let z=[];F.stops.forEach((U,X)=>{let x=kr(f,U.target);x&&z.push({index:X,element:x})}),F.entries=z,F.dirty=!1}function bt(){let z=F.entries.findIndex(x=>x.index===F.index),U=`Stop ${z+1} of ${F.entries.length}`;K.textContent!==U&&(K.textContent=U);let X=b.activeElement;W.disabled=z<=0,_.disabled=z+1>=F.entries.length,(X===_&&_.disabled||X===W&&W.disabled)&&(_.disabled?j:_).focus({preventScroll:!0})}function wt(){re=null,s.guideTravel=null,e.classList.remove("is-travelling"),t.tabIndex=0,t.removeAttribute("aria-disabled"),t.style.removeProperty("--bc-walk-x"),t.style.removeProperty("--bc-walk-y")}function je(){for(let z of Ae)z.scrollTo({left:z.scrollLeft,top:z.scrollTop,behavior:"instant"});Ae=[]}function Ke(z=!0){let U=F.stops[F.index],X=!F.visited.has(F.index);F.visited.add(F.index),w.textContent=(z?"Showing ":"About ")+re.name,wt(),Ae=[],s.tourPointing=z,u(U,X)}function be(z,U=t.getBoundingClientRect()){let X=F.stops[z.index],x=performance.now(),Q=s.guideTravel?.facing??s.guideDirection?.x??0;return c(),re={x:U.left+U.width/2,y:U.bottom,started:x,last:x,speed:0,settledSince:x,name:""},s.guideTravel={phase:"walk",elapsed:0,facing:Q,stride:0,point:0},s.guideDirection=null,s.tourPointing=!1,e.classList.add("is-travelling"),t.tabIndex=-1,t.setAttribute("aria-disabled","true"),F.index=z.index,bt(),M(z.element,X.target,X.displayText),X}function ot(z){if(!F)return;de();let U=F.entries.filter(x=>z*(x.index-F.index)>0),X=z>0?U[0]:U.at(-1);X?be(X):st()}function st(){F.dirty&&de();let z=F.entries.find(U=>U.index===F.index);if(z)bt(),D!==z.element&&M(z.element,$,I.textContent);else{let U=F.entries.find(X=>X.index>F.index)||F.entries.at(-1);U?be(U):De(e.contains(b.activeElement))}}function Qe(z,U=t.getBoundingClientRect()){if((D||F)&&De(),!z?.length)return null;let X=new MutationObserver(te);return F={stops:z,entries:[],visited:new Set,observer:X,index:-1,dirty:!0},de(),F.entries.length?(X.observe(f,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-bot-showcase","id","class","style","hidden","aria-hidden","inert","open"]}),window.addEventListener("resize",te),e.classList.add("is-touring"),be(F.entries[0],U)):(F=null,null)}function Ht(z,U,X,x){let Q=re,Y=s.guideTravel,he=performance.now(),le=Math.min(.08,Math.max(0,he-Q.last)/1e3);Q.last=he,Y.elapsed=(he-Q.started)/1e3;let ve=J.getBoundingClientRect(),He=ue=>Ot(ue,z.left+ve.width/2,z.right-ve.width/2),ke=ue=>Ot(ue,z.top+ve.height,z.bottom),Te=ve.left+ve.width/2,Ne=ve.bottom;if(Q.x=He(Q.x),Q.y=ke(Q.y),we.matches&&x){Ke();return}if(Y.phase==="walk"){let ue=Te,Ue=Ne;if(!x){let k=D.getBoundingClientRect();ue=He(k.left+k.width/2),Ue=ke(k.top+k.height/2)}(Q.goalX===void 0||Math.hypot(ue-Q.goalX,Ue-Q.goalY)>1.5)&&(Q.settledSince=he,Q.goalX=ue,Q.goalY=Ue);let We=ue-Q.x,se=Ue-Q.y,ye=Math.hypot(We,se);Q.speed=Math.max(Q.speed,Ot(ye/.78,230,1600));let Ge=Math.min(ye,le*Q.speed);ye>1&&(Q.x+=We/ye*Ge,Q.y+=se/ye*Ge,Math.abs(We)>2&&(Y.facing+=(We/ye-Y.facing)*Math.min(1,le*12))),Y.stride=Math.min(1,Y.elapsed/.12,ye/18),x&&ye-Ge<=1&&(he-Q.settledSince>=90||Y.elapsed>2)&&(Q.x=Te,Q.y=Ne,Q.turnStart=he,Q.turnFrom=Y.facing,Y.phase="turn")}if(Y.phase==="turn"){let ue=Ot((he-Q.turnStart)/300,0,1),Ue=ue*ue*(3-2*ue);if(Y.stride=0,Y.point=Ue,Y.facing=Q.turnFrom+(B.nx-Q.turnFrom)*Ue,Q.x=Te,Q.y=Ne,ue>=1&&x){Ke();return}}t.style.setProperty("--bc-walk-x",((Q.x-Te)*U).toFixed(2)+"px"),t.style.setProperty("--bc-walk-y",((Q.y-Ne)*X).toFixed(2)+"px")}function At(){if(F?.dirty&&st(),!D)return null;let z=D.getBoundingClientRect();if(!D.isConnected||!z.width||!z.height||getComputedStyle(D).visibility!=="visible"||D.closest("[inert], [aria-hidden=true]")||D.getAttribute("data-bot-showcase")!==$&&D.id!==$||o&&!n.contains(D))return F?(de(),st()):Ze($,I.textContent),null;ee!==D.parentElement&&(ee=D.parentElement,Z=Lr(D));let U=at(),X=g.getBoundingClientRect(),x=X.width?g.clientWidth/X.width:1,Q=X.height?g.clientHeight/X.height:1,Y=Mr(z,U,Z),he=Y.right>Y.left&&Y.bottom>Y.top;if(!he&&!F&&(V||performance.now()-q>2e3))return De(b.activeElement===y),null;if(H.hidden=!he,!he){if(F&&U.right>U.left&&U.bottom>U.top){let se=e.getBoundingClientRect(),ye=Ot(se.left,U.left+6,U.right-se.width-6),Ge=Ot(se.top,U.top+6,U.bottom-se.height-6);e.style.setProperty("--bc-guide-width",Math.max(1,U.right-U.left-12)*x+"px"),Math.abs(ye-se.left)>1&&e.style.setProperty("--bc-guide-x",(ye-X.left)*x+"px"),Math.abs(Ge-se.top)>1&&e.style.setProperty("--bc-guide-y",(Ge-X.top)*Q+"px"),ie=""}return s.guideDirection=null,s.tourPointing=!1,re&&(we.matches||performance.now()-q>2e3?Ke(!1):U.right>U.left&&U.bottom>U.top&&Ht(U,x,Q,!1)),null}V=!0;let le=se=>Math.round(se*10)/10+"px",ve=e.getBoundingClientRect(),{x:He,y:ke}=Os(Y,U,ve.width,ve.height),Te=[Y.left,Y.top,Y.right,Y.bottom,X.left,X.top,x,Q,He,ke,U.left,U.right].join("/");Te!==ie&&(ie=Te,H.style.left=le((Y.left-X.left)*x),H.style.top=le((Y.top-X.top)*Q),H.style.width=le((Y.right-Y.left)*x),H.style.height=le((Y.bottom-Y.top)*Q),e.style.setProperty("--bc-guide-width",le(Math.max(1,U.right-U.left-12)*x)),e.style.setProperty("--bc-guide-x",le((He-X.left)*x)),e.style.setProperty("--bc-guide-y",le((ke-X.top)*Q)),F&&e.classList.toggle("avatar-on-right",He+ve.width<=Y.left));let Ne=(F?J:t).getBoundingClientRect(),ue=(Y.left+Y.right)/2-(Ne.left+Ne.width/2),Ue=(Y.top+Y.bottom)/2-(Ne.top+Ne.height/2),We=Math.hypot(ue,Ue)||1;return B.nx=ue/We,B.ny=Ue/We,re&&Ht(U,x,Q,!0),s.guideTravel?.phase==="walk"?(s.guideDirection=null,null):(F&&!re&&(s.tourPointing=!0),s.guideDirection??(s.guideDirection={x:0,y:0}),s.guideDirection.x=B.nx,s.guideDirection.y=B.ny,B)}function Ze(z,U){F&&De();let X=kr(f,z);return X?(M(X,z,U),!0):(De(b.activeElement===y),!1)}function M(z,U,X){je();let x=t.getBoundingClientRect(),Q=b.activeElement!=null,Y=D&&F;!D&&r==="inline"&&(Me=document.createElement("div"),Me.style.height=e.getBoundingClientRect().height+"px",a.before(Me),document.body.append(a)),D=z,$=U,ee=D.parentElement,ie="",la.delete(De),la.add(De),document.addEventListener("keydown",Wr),V=!1,q=performance.now(),Z=Lr(D);let he=(D.getAttribute("aria-label")||D.querySelector("h1,h2,h3,h4,h5,h6")?.textContent||D.matches("button,a,label,summary,h1,h2,h3,h4,h5,h6")&&D.textContent||$).trim();re&&(re.name=he),w.textContent=(re?"Walking to ":"Showing ")+he,I.textContent=X,I.scrollTop=0,g.hidden=!1,H.hidden=!0,H.style.borderRadius=getComputedStyle(D).borderRadius;let le=at(),ve=g.getBoundingClientRect();e.style.setProperty("--bc-guide-width",Math.max(1,le.right-le.left-12)+"px"),Y||(e.style.setProperty("--bc-guide-x",Ot(x.left,le.left+6,le.right-260)-ve.left+"px"),e.style.setProperty("--bc-guide-y",Ot(x.top,le.top+6,le.bottom-110)-ve.top+"px")),e.classList.remove("is-minimized"),e.classList.add("is-guiding"),l(),Q&&!Y&&(F?_.disabled?j:_:y).focus({preventScroll:!0});let He=D.getBoundingClientRect(),ke=Mr(He,le,Z);if(ke.left>He.left||ke.top>He.top||ke.right<He.right||ke.bottom<He.bottom){let Te=we.matches?"instant":"smooth";if(o)for(let{node:Ne,x:ue,y:Ue}of Z){if(Ne!==n&&!n.contains(Ne))break;let We=Ne.getBoundingClientRect(),se=D.getBoundingClientRect(),ye=ue&&(se.left<We.left||se.right>We.right)?se.left-We.left:0,Ge=Ue&&(se.top<We.top||se.bottom>We.bottom)?se.top-We.top:0;(ye||Ge)&&(F&&Te==="smooth"&&Ae.push(Ne),Ne.scrollBy({left:ye,top:Ge,behavior:Te}))}else F&&Te==="smooth"&&(Ae=Z.map(Ne=>Ne.node),document.scrollingElement&&Ae.push(document.scrollingElement)),D.scrollIntoView({block:He.height>(le.bottom-le.top)*.7?"start":"center",inline:"nearest",behavior:Te})}At()}return{start:Ze,startTour:Qe,end:De,refresh:At,get currentStop(){return F?.stops[F.index]}}}var As=`
:host {
  all: initial;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  color: #181715;
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
*, *::before, *::after {
  box-sizing: border-box;
}
.bc-ic {
  width: 15px;
  height: 15px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.bc-ic.solid {
  fill: currentColor;
  stroke: none;
}
button:focus-visible,
.bc-stage-card:focus-visible {
  outline: 2px solid #6aa6ff;
  outline-offset: 2px;
}
.bc-root {
  position: fixed;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  pointer-events: none;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.bc-root.pos-bottom-right {
  right: 20px;
  bottom: 20px;
  align-items: flex-end;
}
.bc-root.pos-bottom-left {
  left: 20px;
  bottom: 20px;
  align-items: flex-start;
}
.bc-root.pos-inline,
.bc-root.pos-contained {
  position: relative;
  right: auto;
  left: auto;
  bottom: auto;
  z-index: 20;
  align-items: center;
}
.bc-root.pos-contained {
  position: absolute;
  right: 16px;
  bottom: 16px;
  align-items: flex-end;
}
.bc-root.pos-contained.pos-bottom-left {
  left: 16px;
  right: auto;
  align-items: flex-start;
}

/* Companion Row: Chat Drawer + Avatar Stage side by side on desktop */
.bc-companion-row {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  max-width: calc(100vw - 28px);
}
.pos-bottom-left .bc-companion-row {
  flex-direction: row-reverse;
}

/* Avatar Stage */
.bc-stage-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
.bc-stage-slot { display: contents; }
.bc-stage-card {
  pointer-events: auto;
  position: relative;
  width: var(--bc-w, 168px);
  height: var(--bc-h, 204px);
  cursor: pointer;
  user-select: none;
  filter: drop-shadow(0 12px 26px rgba(10, 14, 26, 0.3));
  border-radius: 20px;
  transition: width 0.24s ease, height 0.24s ease, transform 0.18s ease;
}
.bc-stage-card:hover {
  transform: translateY(-2px);
}
.bc-stage-card.shape-circle {
  width: var(--bc-orb, 152px);
  height: var(--bc-orb, 152px);
  border-radius: 50%;
}
.bc-stage-card canvas[hidden] { display: none; }
.bc-stage-card canvas {
  position: absolute;
  inset: 0;
  pointer-events: none;
  width: 100%;
  height: 100%;
  display: block;
}

/* Minimized Pill */
.bc-minimized-pill {
  pointer-events: auto;
  display: none;
  align-items: center;
  gap: 9px;
  padding: 8px 14px 8px 10px;
  border-radius: 999px;
  background: #0d1322;
  color: #f4f7ff;
  border: 1px solid rgba(255,255,255,0.14);
  box-shadow: 0 8px 24px rgba(0,0,0,0.28);
  cursor: pointer;
  font: inherit;
  font-size: 13.5px;
  font-weight: 600;
}
.bc-root.is-minimized .bc-companion-row {
  display: none;
}
.bc-root.is-minimized .bc-minimized-pill {
  display: inline-flex;
}
.bc-pill-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #34d6bf;
  box-shadow: 0 0 0 3px rgba(52, 214, 191, 0.24);
}

/* Floating Speech Caption Bubble */
.bc-caption {
  position: absolute;
  bottom: calc(100% + 8px);
  right: 0;
  min-width: 180px;
  max-width: 260px;
  padding: 9px 12px;
  border-radius: 13px;
  background: rgba(13, 19, 34, 0.95);
  color: rgba(244, 247, 255, 0.72);
  font-size: 12.8px;
  line-height: 1.42;
  box-shadow: 0 8px 22px rgba(0,0,0,0.24);
  border: 1px solid rgba(255,255,255,0.12);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.pos-bottom-left .bc-caption {
  right: auto;
  left: 0;
}
.bc-caption.visible {
  pointer-events: auto;
  opacity: 1;
  transform: translateY(0);
}
.bc-caption .said {
  color: #f4f7ff;
}
.bc-caption mark {
  background: #b83353;
  color: #ffffff;
  padding: 0 3px;
  border-radius: 4px;
}

/* Tap-to-Speak Prompt Badge */
.bc-unmute-prompt {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  padding: 4px 10px;
  border-radius: 999px;
  background: #1a5fe6;
  color: #ffffff;
  font-size: 11.5px;
  font-weight: 650;
  box-shadow: 0 4px 12px rgba(26, 95, 230, 0.45);
  animation: bcPulse 2s infinite;
  pointer-events: none;
}
@keyframes bcPulse {
  0%, 100% { transform: translateX(-50%) scale(1); }
  50% { transform: translateX(-50%) scale(1.05); }
}

/* Stage Mini Controls Dock */
.bc-controls {
  pointer-events: auto;
  margin-top: 6px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 4px;
  border-radius: 999px;
  background: rgba(13, 19, 34, 0.92);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.12);
  box-shadow: 0 4px 14px rgba(0,0,0,0.22);
}
.bc-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: #dbe3f4;
  min-width: 30px;
  height: 30px;
  padding: 0 9px;
  border-radius: 999px;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: background 0.14s ease, color 0.14s ease;
}
.bc-btn:hover {
  background: rgba(255,255,255,0.14);
  color: #ffffff;
}
.bc-btn.accent {
  background: #1a5fe6;
  color: #ffffff;
}
.bc-btn.accent:hover {
  background: #2f71f0;
}

/* AIML Q&A Chat Panel */
.bc-chat {
  pointer-events: auto;
  width: 332px;
  max-width: calc(100vw - 28px);
  max-height: min(460px, 72dvh);
  display: none;
  flex-direction: column;
  background: #ffffff;
  color: #0d1322;
  border-radius: 18px;
  border: 1px solid rgba(13, 19, 34, 0.12);
  box-shadow: 0 18px 44px -10px rgba(13, 19, 34, 0.34);
  overflow: hidden;
}
.bc-chat.open {
  display: flex;
  animation: bcChatIn 0.2s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.bc-root [hidden], .bc-root.customizing .bc-chat:not(.bc-customizer) { display: none; }
.bc-customizer { width: 306px; }
.bc-look-body { overflow-y: auto; overscroll-behavior: contain; min-height: 0; padding: 15px; }
.bc-look-fields, .bc-look-colors { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.bc-look-fields label, .bc-look-colors label { color: #3b4556; font: 600 12px/1.35 system-ui, sans-serif; }
.bc-look-fields label { display: grid; gap: 5px; }
.bc-look-fields select {
  width: 100%; min-width: 0; padding: 7px 4px; border-radius: 7px; border: 1px solid #c8d0df;
  color: #202837; background: #fff; font: 400 13px/1.3 system-ui, sans-serif;
}
.bc-look-colors { border-top: 1px solid #e1e5ec; margin-top: 14px; padding-top: 13px; gap: 8px 12px; }
.bc-look-colors label { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
.bc-look-colors input {
  appearance: none; box-sizing: border-box; width: 35px; height: 30px; padding: 3px; border: 1px solid #c8d0df;
  border-radius: 8px; background: #fff; cursor: pointer;
}
.bc-look-colors input::-webkit-color-swatch-wrapper { padding: 0; }
.bc-look-colors input::-webkit-color-swatch { border: 0; border-radius: 4px; }
.bc-look-colors input::-moz-color-swatch { border: 0; border-radius: 4px; }
.bc-look-footer {
  display: flex; align-items: center; justify-content: space-between; flex: none; padding: 9px 13px;
  border-top: 1px solid #e1e5ec; background: #f6f8fb;
}
.bc-look-reset { border: 0; background: transparent; color: #374257; padding: 6px 0; font: 600 12px system-ui; cursor: pointer; }
.bc-look-reset:disabled { opacity: .5; cursor: default; }
.bc-customizer :focus-visible { outline: 2px solid #3549ca; outline-offset: 2px; }
.bc-look-toggle[aria-expanded="true"] { background: #e6eaff; color: #192558; }
@keyframes bcChatIn {
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
}
.bc-chat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 11px 12px 11px 14px;
  background: #0d1322;
  color: #f4f7ff;
}
.bc-chat-title {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.bc-chat-title strong {
  font-size: 13.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bc-chat-title span {
  font-size: 11.5px;
  color: #8fa0c2;
}
.bc-chat-close {
  appearance: none;
  border: none;
  background: rgba(255,255,255,0.1);
  color: #cbd5e1;
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.bc-chat-close:hover {
  background: rgba(255,255,255,0.2);
  color: #ffffff;
}
.bc-chat-head,
.bc-chips,
.bc-form {
  flex: none;
}
.bc-messages {
  /* The log is the only part that shrinks, so the input row is never clipped in short layouts. */
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: #f3f5f9;
  min-height: 84px;
}
.bc-msg {
  max-width: 86%;
  padding: 8.5px 12px;
  border-radius: 13px;
  font-size: 13.2px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.bc-msg.bot {
  align-self: flex-start;
  background: #ffffff;
  color: #0d1322;
  border: 1px solid #dbe1ec;
  border-bottom-left-radius: 4px;
}
.bc-msg.user {
  align-self: flex-end;
  background: #1a5fe6;
  color: #ffffff;
  border-bottom-right-radius: 4px;
}
.bc-msg a {
  color: #1a5fe6;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.bc-msg a:focus-visible {
  outline: 2px solid #1a5fe6;
  outline-offset: 2px;
  border-radius: 3px;
}
.bc-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 7px 10px;
  background: #f3f5f9;
  border-top: 1px solid #e3e8f0;
}
.bc-chips:empty {
  display: none;
}
.bc-chip {
  appearance: none;
  border: 1px solid #c8d0df;
  background: #ffffff;
  color: #2a3348;
  padding: 4px 10px;
  border-radius: 999px;
  font: inherit;
  font-size: 11.8px;
  font-weight: 550;
  cursor: pointer;
  transition: background 0.12s ease, border-color 0.12s ease;
}
.bc-chip:hover {
  background: #edf3ff;
  border-color: #1a5fe6;
  color: #1a5fe6;
}
.bc-form {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  background: #ffffff;
  border-top: 1px solid #e3e8f0;
}
.bc-input {
  flex: 1;
  min-width: 0;
  border: 1px solid #c8d0df;
  border-radius: 999px;
  padding: 8px 13px;
  font: inherit;
  font-size: 16px; /* stops iOS Safari zooming the page on focus */
  background: #f7f9fc;
  color: #0d1322;
  outline: none;
}
.bc-input:focus {
  border-color: #1a5fe6;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(26, 95, 230, 0.16);
}
.bc-send {
  appearance: none;
  border: none;
  background: #1a5fe6;
  color: #ffffff;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.bc-send:hover {
  background: #124bc0;
}
.bc-send .bc-ic {
  width: 17px;
  height: 17px;
}

/* Mobile Responsive Layout (Viewport <= 640px OR Narrow Preview Container): Keep Speaking Avatar Visible Above Chat! */
.bc-root.is-narrow-host.pos-contained {
  right: 10px;
  left: 10px;
  bottom: 10px;
  align-items: flex-end;
}
.bc-root.is-narrow-host .bc-companion-row {
  flex-direction: column-reverse;
  align-items: flex-end;
  gap: 8px;
  width: 100%;
}
.bc-root.is-narrow-host.pos-bottom-left .bc-companion-row {
  flex-direction: column-reverse;
  align-items: flex-start;
}
.bc-root.is-narrow-host .bc-stage-card {
  width: 114px;
  height: 138px;
}
.bc-root.is-narrow-host .bc-stage-card.shape-circle {
  width: 108px;
  height: 108px;
}
.bc-root.is-narrow-host:is(.chat-is-open,.customizing) .bc-stage-card {
  width: 88px;
  height: 104px;
}
.bc-root.is-narrow-host:is(.chat-is-open,.customizing) .bc-stage-card.shape-circle {
  width: 84px;
  height: 84px;
}
.bc-root.is-narrow-host .bc-chat {
  width: 100%;
  max-width: 100%;
  max-height: 340px;
}
.bc-root.is-narrow-host.pos-contained .bc-customizer {
  max-height: min(390px, calc(var(--bc-host-h, 520px) - 182px), calc(100dvh - 192px));
}
.bc-root.is-narrow-host .bc-stage-wrap { max-width: 100%; }
.bc-root.is-narrow-host .bc-controls { max-width: 100%; gap: 2px; flex-wrap: wrap; justify-content: center; }
.bc-root.is-narrow-host .bc-btn {
  min-height: 34px;
  padding: 0 6px;
}

@media (max-width: 640px) {
  .bc-root.pos-bottom-right,
  .bc-root.pos-bottom-left,
  .bc-root.pos-contained {
    right: 10px;
    left: 10px;
    bottom: 10px;
    align-items: flex-end;
  }
  .bc-companion-row {
    flex-direction: column-reverse;
    align-items: flex-end;
    gap: 8px;
    width: 100%;
  }
  .pos-bottom-left .bc-companion-row {
    flex-direction: column-reverse;
    align-items: flex-start;
  }
  .bc-stage-card {
    width: 116px;
    height: 140px;
  }
  .bc-stage-card.shape-circle {
    width: 110px;
    height: 110px;
  }
  .bc-root:is(.chat-is-open,.customizing) .bc-stage-card {
    width: 88px;
    height: 104px;
  }
  .bc-root:is(.chat-is-open,.customizing) .bc-stage-card.shape-circle {
    width: 84px;
    height: 84px;
  }
  .bc-chat {
    width: 100%;
    max-width: 100%;
    max-height: 52dvh;
  }
  .bc-btn {
    min-height: 34px;
    padding: 0 10px;
  }
  .bc-customizer { max-height: min(398px, calc(100dvh - 186px - env(safe-area-inset-bottom, 0px))); }
  .bc-look-fields select { font-size: 16px; }
}
@media (max-width: 640px) and (min-height: 600px) {
  .bc-root.customizing:not(.is-narrow-host) .bc-stage-card { width: 136px; height: 164px; }
  .bc-root.customizing:not(.is-narrow-host) .bc-stage-card.shape-circle { width: 136px; height: 136px; }
  .bc-customizer { max-height: min(398px, calc(100dvh - 250px - env(safe-area-inset-bottom, 0px))); }
}
@media (max-width: 360px) {
  .bc-controls { gap: 2px; }
  .bc-controls .bc-btn { padding: 0 6px; }
}
/* Keep the input and avatar in view on short landscape screens. */
@media (max-height: 540px) {
  .bc-messages { min-height: 0; }
  .bc-chips { max-height: 52px; overflow-y: auto; }
}
@media (max-width: 640px) and (max-height: 490px) {
  .bc-root.chat-is-open:not(.is-guiding,.customizing) .bc-stage-wrap { flex-direction: row; gap: 8px; }
  .bc-root.chat-is-open:not(.is-guiding,.customizing) .bc-stage-card { width: 62px; height: 72px; }
  .bc-root.chat-is-open:not(.is-guiding,.customizing) .bc-stage-card.shape-circle { height: 62px; }
  .bc-root.chat-is-open .bc-chat:not(.bc-customizer) { max-height: calc(100dvh - 112px - env(safe-area-inset-bottom, 0px)); }
  .bc-root.chat-is-open .bc-controls .bc-btn { padding: 0 6px; }
  .bc-root.chat-is-open .bc-look-toggle span { display: none; }
}


.bc-guide-layer { position: fixed; inset: 0; pointer-events: none; z-index: 2147483001; overflow: hidden; }
.bc-guide-layer.is-contained { position: absolute; z-index: 21; }
.bc-guide-layer[hidden], .bc-guide-ring[hidden], .bc-guide-summary { display: none; }
.bc-guide-ring {
  position: absolute; pointer-events: none; border: 3px solid #544bd1;
  box-shadow: inset 0 0 0 2px #fff, 0 0 0 2px #fff, 0 0 12px #25207155;
}
.bc-root.is-guiding {
  position: fixed; right: auto; bottom: auto; left: var(--bc-guide-x); top: var(--bc-guide-y);
  z-index: 2147483002;
  width: min(260px, var(--bc-guide-width)); max-width: none; padding: 0;
  transition: left .23s ease-out, top .23s ease-out;
}
.bc-root.pos-contained.is-guiding { position: absolute; z-index: 22; }
.bc-root.is-guiding .bc-companion-row { display: block; max-width: none; width: 100%; }
.bc-root.is-guiding .bc-stage-wrap {
  display: flex; flex-direction: row; align-items: center; width: 100%; gap: 4px;
  padding: 5px 8px 5px 2px; color: #24253a; background: #fff; border: 1px solid #d6d1ed;
  border-radius: 15px; box-shadow: 0 6px 22px #17132d33;
}
.bc-root.avatar-on-right .bc-stage-wrap { flex-direction: row-reverse; padding: 5px 2px 5px 8px; }
.bc-root.is-guiding .bc-stage-slot { display: block; flex: 0 0 37%; }
.bc-root.is-guiding .bc-stage-wrap .bc-stage-card[role] {
  width: 100%; height: 107px; filter: none; transform: none; transition: none;
}
.bc-root.is-guiding :is(.bc-chat, .bc-controls, .bc-caption, .bc-unmute-prompt) { display: none; }
.bc-root.is-guiding .bc-guide-summary {
  pointer-events: auto;
  display: grid; min-width: 0; flex: 1; gap: 3px;
  font: 13px/1.35 system-ui, sans-serif;
}
.bc-guide-label { font-weight: 700; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere; color: #343056; }
.bc-guide-answer { max-height: 4.05em; overflow-y: auto; overflow-wrap: anywhere; overscroll-behavior: contain; }
.bc-guide-answer:empty { display: none; }
.bc-guide-back {
  justify-self: start; border: 0; border-radius: 5px; padding: 4px 0; background: transparent;
  color: #3f37a2; font: 650 12px/1.4 system-ui, sans-serif; cursor: pointer;
}
.bc-guide-back:hover { text-decoration: underline; }
.bc-tour-progress, .bc-tour-controls { display: none; }
.bc-root.is-touring { width: min(304px, var(--bc-guide-width)); transition: none; }
.bc-root.is-touring .bc-stage-slot { height: 120px; }
.bc-root.is-touring .bc-stage-wrap .bc-stage-card[role] { height: 100%; }
.bc-root.is-travelling .bc-stage-wrap .bc-stage-card[role] {
  transform: translate3d(var(--bc-walk-x, 0px), var(--bc-walk-y, 0px), 0);
  pointer-events: none; z-index: 1;
}
.bc-root.is-travelling .bc-guide-answer { visibility: hidden; }
.bc-root.is-travelling .bc-stage-wrap { background: transparent; border-color: transparent; box-shadow: none; }
.bc-root.is-travelling .bc-guide-summary { position: relative; isolation: isolate; }
.bc-root.is-travelling .bc-guide-summary::before {
  content: ""; position: absolute; z-index: -1; inset: -6px; background: #fff;
  border: 1px solid #d6d1ed; border-radius: 12px; box-shadow: 0 4px 16px #17132d22;
}
.bc-root.is-touring .bc-guide-back { display: none; }
.bc-root.is-touring .bc-tour-progress { display: block; color: #58516d; font: 600 11px/1.4 system-ui, sans-serif; }
.bc-root.is-touring .bc-tour-controls { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 3px; }
.bc-tour-controls button {
  min-height: 32px; padding: 3px 7px; border-radius: 6px; border: 1px solid #d6d1ed;
  background: white; color: #38325d; font: 600 12px/1.3 system-ui, sans-serif; cursor: pointer;
}
.bc-tour-controls .bc-tour-next:not(:disabled), .bc-tour-controls .bc-tour-next:disabled + .bc-tour-finish {
  background: #463baf; border-color: #463baf; color: white;
}
.bc-tour-controls button:disabled { opacity: .44; cursor: default; }
.bc-tour-controls button:focus-visible { outline: 2px solid #4239a9; outline-offset: 2px; }
@media (pointer: coarse), (max-width: 640px) {
  .bc-tour-controls button { min-width: 44px; min-height: 44px; }
}
@media (prefers-reduced-motion: reduce) { .bc-root.is-guiding { transition: none; } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
`,nt={look:'<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21a9 9 0 1 1 9-9c0 2.5-1.5 4-4 4h-2a1.5 1.5 0 0 0-1.3 2.3l.4.6C15 20.2 13.7 21 12 21Z"/><circle cx="7.5" cy="11" r=".8"/><circle cx="10" cy="7" r=".8"/><circle cx="15" cy="8" r=".8"/></svg>',play:'<svg class="bc-ic solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 4.8v14.4a.6.6 0 0 0 .92.5l11.3-7.2a.6.6 0 0 0 0-1L8.42 4.3a.6.6 0 0 0-.92.5z"/></svg>',stop:'<svg class="bc-ic solid" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.2"/></svg>',chat:'<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',volume:'<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/></svg>',muted:'<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>',minus:'<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',close:'<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',send:'<svg class="bc-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></svg>'},vr={compact:{w:136,h:166,orb:126},standard:{w:172,h:210,orb:158},large:{w:216,h:262,orb:196}},Ts=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+\.[a-z]{2,}[^\s<>"']*|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|\+?\d[\d ().-]{6,}\d)/gi;function ys(e,t){let a=0;for(let n of t.matchAll(Ts)){let r=n[0].replace(/[.,!?;:)]+$/,""),s="";if(/^https?:\/\//i.test(r))s=r;else if(/^www\./i.test(r))s=`https://${r}`;else if(r.includes("@"))s=`mailto:${r}`;else{let i=r.replace(/\D/g,"");(r.startsWith("+")||i.length>=9)&&(s=`tel:${r.replace(/[^\d+]/g,"")}`)}if(!s)continue;e.append(t.slice(a,n.index));let l=document.createElement("a");l.href=s,l.textContent=r,s.startsWith("http")&&(l.target="_blank",l.rel="noopener noreferrer"),e.append(l),a=n.index+r.length}e.append(t.slice(a))}async function Cr(e={},t={}){let a={name:"Aria",role:"Website Companion",company:"bot.computer",website:typeof location<"u"?location.origin:"https://bot.computer",greeting:"Hi! Welcome to our website! Ask me anything below.",position:"bottom-right",size:"standard",autoGreet:!1,eyeTracking:!0,showCaptions:!0,chatEnabled:!0,speechEnabled:!0,chatStartOpen:!1,allowVisitorCustomization:!1,baseBrain:!0,facts:{},rememberChat:!0,persona:null,wasmUrl:"./tts.wasm",voiceEngine:"neural",aimlUrl:"",aimlXml:"",voice:{gender:"female",pitchHz:192,speed:1.05,expressiveness:1.06},avatar:{...Ea},...e};a.speechEnabled=!1,a.renderMode="2d",a.avatar={...Ea,...e.avatar||{}},a.persona=_t(a.persona),a.persona&&e.greeting===void 0&&(a.greeting=Jo(a.persona,a));let n=()=>a.persona?a.persona.mood:"",r=document.createElement("div");r.className="bot-computer-widget-host";let s=document.body;if((a.position==="inline"||a.position==="contained")&&a.container){let T=typeof a.container=="string"?document.querySelector(a.container):a.container;T&&(s=T)}s.appendChild(r);let l=r.attachShadow({mode:"open"}),i=document.createElement("style");i.textContent=As,l.appendChild(i);let c=vr[a.size]||vr.standard,u=a.position==="bottom-left"?"pos-bottom-left":a.position==="inline"?"pos-inline":a.position==="contained"?`pos-contained ${a.align==="left"?"pos-bottom-left":""}`:"pos-bottom-right",d=document.createElement("div");d.className=`bc-root ${u}`,d.style.setProperty("--bc-w",`${c.w}px`),d.style.setProperty("--bc-h",`${c.h}px`),d.style.setProperty("--bc-orb",`${c.orb}px`),d.innerHTML=`
    <button type="button" class="bc-minimized-pill" part="pill">
      <span class="bc-pill-dot"></span>
      <span class="bc-pill-label"></span>
    </button>
    <div class="bc-companion-row">
      <section class="bc-chat">
        <header class="bc-chat-head">
          <div class="bc-chat-title">
            <strong class="bc-head-name"></strong>
            <span class="bc-head-status">Ready</span>
          </div>
          <button type="button" class="bc-chat-close" title="Close chat" aria-label="Close chat">${nt.close}</button>
        </header>
        <div class="bc-messages" role="log" aria-live="polite"></div>
        <div class="bc-chips"></div>
        <form class="bc-form">
          <input type="text" class="bc-input" placeholder="Ask a question\u2026" autocomplete="off" aria-label="Your question" />
          <button type="submit" class="bc-send" title="Send" aria-label="Send">${nt.send}</button>
        </form>
      </section>

      <section id="bc-look" class="bc-chat bc-customizer" aria-label="Customize avatar" hidden>
        <header class="bc-chat-head">
          <div class="bc-chat-title"><strong>Customize avatar</strong><span>Only your view changes</span></div>
          <button type="button" class="bc-chat-close bc-look-close" aria-label="Close customizer">${nt.close}</button>
        </header>
        <div class="bc-look-body">
          <div class="bc-look-fields"></div>
          <div class="bc-look-colors"></div>
        </div>
        <footer class="bc-look-footer">
          <button type="button" class="bc-look-reset">Restore original look</button>
          <button type="button" class="bc-btn accent bc-look-done">Done</button>
        </footer>
      </section>
      <div class="bc-stage-wrap">
        <div class="bc-caption" aria-live="off"></div>
        <div class="bc-stage-slot">
          <div class="bc-stage-card" role="button" tabindex="0">
            <canvas width="360" height="440"></canvas>
            <canvas class="bc-model" width="360" height="440" aria-hidden="true"></canvas>
            <div class="bc-unmute-prompt" hidden>Tap to hear</div>
          </div>
        </div>
        <div class="bc-guide-summary">
          <div role="status" aria-atomic="true"><span id="bc-tour-progress" class="bc-tour-progress"></span><strong id="bc-guide-label" class="bc-guide-label"></strong></div>
          <div id="bc-guide-answer" class="bc-guide-answer"></div>
          <button type="button" class="bc-guide-back" aria-describedby="bc-guide-label bc-guide-answer">\u2190 Back to chat</button>
          <div class="bc-tour-controls" role="group" aria-label="Tour navigation" aria-describedby="bc-tour-progress bc-guide-label bc-guide-answer">
            <button type="button" class="bc-tour-prev">Back</button>
            <button type="button" class="bc-tour-next">Next</button>
            <button type="button" class="bc-tour-finish">Finish</button>
          </div>
        </div>
        <div class="bc-controls">
          <button type="button" class="bc-btn bc-speak-btn" title="Speak the greeting">${nt.play}<span>Speak</span></button>
          <button type="button" class="bc-btn accent bc-ask-btn" title="Ask a question">${nt.chat}<span>Ask</span></button>
          <button type="button" class="bc-btn bc-look-toggle" aria-label="Customize avatar" title="Customize avatar" aria-controls="bc-look" aria-expanded="false" hidden>${nt.look}<span>Customize</span></button>
          <button type="button" class="bc-btn bc-mute-btn" title="Mute" aria-label="Mute" aria-pressed="false">${nt.volume}</button>
          <button type="button" class="bc-btn bc-min-btn" title="Minimize" aria-label="Minimize">${nt.minus}</button>
        </div>
      </div>
    </div>
  `,l.appendChild(d);let o=d.querySelector("canvas"),f=d.querySelector(".bc-model"),g=null,H=d.querySelector(".bc-stage-card"),b=d.querySelector(".bc-caption"),y=d.querySelector(".bc-unmute-prompt"),I=d.querySelector(".bc-chat"),w=d.querySelector(".bc-head-name"),K=d.querySelector(".bc-head-status"),W=d.querySelector(".bc-messages"),_=d.querySelector(".bc-chips"),j=d.querySelector(".bc-form"),B=d.querySelector(".bc-input"),J=d.querySelector(".bc-speak-btn"),we=d.querySelector(".bc-ask-btn"),D=d.querySelector(".bc-mute-btn"),$=d.querySelector(".bc-min-btn"),Z=d.querySelector(".bc-chat-close"),Me=d.querySelector(".bc-minimized-pill"),V=d.querySelector(".bc-pill-label"),q=d.querySelector(".bc-look-toggle"),ee=d.querySelector(".bc-customizer"),ie=null,F=Pa(a),re=a.avatar;function Ae(T,v=!1){ee.hidden=!T,ee.classList.toggle("open",T),d.classList.toggle("customizing",T),q.setAttribute("aria-expanded",String(T)),T?ee.querySelector("select")?.focus({preventScroll:!0}):v&&q.focus({preventScroll:!0})}function at(){let T=a.allowVisitorCustomization===!0;!T&&(ee.contains(l.activeElement)||l.activeElement===q)&&(a.chatEnabled?we:H).focus({preventScroll:!0}),q.hidden=!T,T?ie?ie.setOwnerAvatar(a.avatar):ie=qo({panel:ee,ownerAvatar:a.avatar,storageKey:t.preview?null:F,onChange:v=>{re=v}}):(Ae(!1),re=a.avatar)}function De(){return a.allowVisitorCustomization!==!0||Te?!1:(x.end(),d.classList.remove("is-minimized"),Ae(!0),!0)}q.onclick=()=>{ee.hidden?De():Ae(!1,!0)};for(let T of ee.querySelectorAll(".bc-look-close, .bc-look-done"))T.onclick=()=>Ae(!1,!0);ee.addEventListener("keydown",T=>{T.key==="Escape"&&(T.preventDefault(),Ae(!1,!0))}),at();let te="Ready",de=T=>{J.title=T?"Stop speaking":a.speechEnabled?"Speak the greeting":"Show the greeting",J.innerHTML=`${T?nt.stop:nt.play}<span>${T?"Stop":a.speechEnabled?"Speak":"Greet"}</span>`};function bt(){let T=String(a.name||"Companion");w.textContent=a.role?`${T} \xB7 ${a.role}`:T,V.textContent=T,Me.title=`Open ${T}`,I.setAttribute("aria-label",`Chat with ${T}`);let v=d.classList.contains("is-guiding");H.title=v?"Replay this answer":a.speechEnabled?`Click to hear ${T}`:`Show the greeting from ${T}`,H.setAttribute("aria-label",H.title)}let wt=()=>{let T=a.avatar.stageShape==="circle"&&a.avatar.framing!=="cutout";H.classList.toggle("shape-circle",T)};bt(),wt(),a.speechEnabled||(D.style.display="none",de(!1)),a.chatEnabled?a.chatStartOpen&&(I.classList.add("open"),d.classList.add("chat-is-open")):we.style.display="none";let je=()=>{let T=a.facts&&typeof a.facts=="object"?a.facts:{},v={name:a.name,role:a.role,company:a.company,website:a.website};for(let{key:oe}of wr)v[oe]=String(T[oe]??"").trim();return v},Ke=new Wa({botProps:je(),baseXml:a.baseBrain!==!1?co:"",persona:a.persona}),be=()=>Ke.quickChips.map(T=>({label:T,query:T}));async function ot(){let T=a.aimlXml||"";if(!T&&a.aimlUrl)try{let v=await fetch(a.aimlUrl);v.ok&&(T=await v.text())}catch(v){console.warn("[bot.computer] Could not fetch AIML XML:",v)}if(T)try{Ke.loadXML(T)}catch(v){console.warn("[bot.computer] Invalid AIML XML:",v)}z(be())}let st=[];function Qe(T,v){let oe=document.createElement("div");return oe.className=`bc-msg ${T}`,T==="bot"?ys(oe,String(v)):oe.textContent=v,W.appendChild(oe),W.scrollTop=W.scrollHeight,st.push({role:T,text:String(v)}),oe}let Ht=a.rememberChat!==!1&&a.position!=="contained"&&!t.preview,At=`bot-computer:chat:${String(a.sessionId||a.name||"bot").toLowerCase()}`;function Ze(){if(Ht)try{sessionStorage.setItem(At,JSON.stringify({v:1,transcript:st.slice(-40),engine:Ke.exportSession(),open:I.classList.contains("open")}))}catch{}}function M(){if(!Ht)return!1;try{let T=JSON.parse(sessionStorage.getItem(At)||"null");if(!T||T.v!==1||!Array.isArray(T.transcript)||!T.transcript.length)return!1;for(let v of T.transcript)v&&(v.role==="bot"||v.role==="user")&&typeof v.text=="string"&&Qe(v.role,v.text);return Ke.importSession(T.engine),T.open&&a.chatEnabled&&(I.classList.add("open"),d.classList.add("chat-is-open")),!0}catch{return!1}}function z(T){_.replaceChildren();for(let v of(T||[]).slice(0,5)){let oe=typeof v=="string"?v:v.label,pe=typeof v=="string"?v:v.query||v.label,ne=document.createElement("button");ne.type="button",ne.className="bc-chip",ne.textContent=oe,ne.onclick=()=>rt(pe,oe),_.appendChild(ne)}}let U=Uo();Dt(U,n());let X={nx:0,ny:0,active:!1},x=Yr({root:d,stage:H,host:r,parent:s,position:a.position,anim:U,onModeChange:bt,onReturn:()=>(I.classList.contains("open")?B:H).focus({preventScroll:!0}),onTourDepart:()=>{k(),Ct(U,"rest"),Gt()},onTourStop:(T,v)=>{v&&(Qe("bot",so(T)||`[Show ${T.target}]`),Ze()),kt(T)},onTourEnd:()=>{k(),Ct(U,"rest")}}),Q=null,Y=null,he=null,le=null,ve=0,He=!1,ke=!1,Te=!1,Ne=0,ue=0,Ue=0,We=null,se=null,ye=0,Ge=T=>{if(!a.eyeTracking||Te)return;let v=o.getBoundingClientRect();if(!v.width||!v.height)return;let oe=v.left+v.width*.5,pe=v.top+v.height*.42;X.nx=Math.max(-1,Math.min(1,(T.clientX-oe)/Math.max(180,window.innerWidth*.35))),X.ny=Math.max(-1,Math.min(1,(T.clientY-pe)/Math.max(160,window.innerHeight*.35))),X.active=!0};window.addEventListener("pointermove",Ge,{passive:!0});function k(){if(Ue++,he){he.onended=null;try{he.stop()}catch{}he=null}He=!1,le=null,it="",se=null,ye=0,Dt(U,n()),de(!1),K.textContent=te}let it="",Wt=[],lt=null;function Lt(T,v){if(!a.showCaptions||!T||!T.words||!T.words.length)return;if(I.classList.contains("open")){b.classList.remove("visible");return}if(lt!==T){lt=T,it="";let Re=String(T.text||"").split(/\s+/).filter(Boolean);Wt=(Re.length===T.words.length?Re:T.words.map(Le=>Le.word)).map(no)}let oe=0,pe=-1;for(let Re=0;Re<T.words.length&&v>=T.words[Re].start;Re++)oe=Re,v<T.words[Re].end&&(pe=Re);let ne=`${oe}:${pe}`;ne!==it&&(it=ne,b.classList.add("visible"),clearTimeout(ue),b.replaceChildren(),Wt.forEach((Re,Le)=>{let Be=document.createElement(Le===pe?"mark":"span");Le!==pe&&(Le<oe||Le===oe&&pe===-1)&&(Be.className="said"),Be.textContent=Re,b.append(Be," ")}))}let ae;function Mt(){return Promise.resolve(null)}function Gt(){let T=globalThis.AudioContext||globalThis.webkitAudioContext}async function pt(T,{emote:v="",defaultEmote:oe="",cues:pe=null,cueWords:ne=0}={}){if(Te)return;k();let Re=Ue,Le=pe?{speechText:String(T),cues:pe,wordCount:ne}:io(T),Be=Le.cues.some(yt=>yt.type==="action"),Tt=v||(Be?"":oe);Tt&&Ct(U,Tt);let fe=()=>{se=Do(Le.cues),ye=performance.now()},Ye=!!gt(Le.speechText)||Le.cues.some(yt=>yt.sound);Ye&&Gt();let vt=null;if(!vt||ke){fe(),!ke&&a.showCaptions&&Ye&&(b.textContent=gt(Le.speechText),b.classList.add("visible"),clearTimeout(ue),ue=setTimeout(()=>b.classList.remove("visible"),Math.max(3500,Math.min(15e3,Le.wordCount*350))));return}if(Y.state==="suspended")try{await Y.resume()}catch{}if(Te||Re!==Ue)return;if(Y.state==="suspended"){y.hidden=!1,fe();return}y.hidden=!0;let xe=/\[[a-zA-Z_/]/.test(Le.speechText)?vt.speakScript(Le.speechText):vt.speak(Le.speechText);if(!xe||!xe.samples||!xe.samples.length){fe();return}let Xt=Y.createBuffer(1,xe.samples.length,xe.sampleRate);Xt.copyToChannel(xe.samples,0),he=Y.createBufferSource(),he.buffer=Xt,he.connect(Y.destination),le=xe,se=Co(xe,Le.cues,Le.wordCount),ye=0,ve=Y.currentTime+.015,He=!0,de(!0),K.textContent="Speaking",he.start(ve),he.onended=()=>{ga(U,se,1/0),se=null,Dt(U,n()),He=!1,le=null,it="",de(!1),K.textContent=te,ue=setTimeout(()=>b.classList.remove("visible"),1600)}}async function rt(T,v){let oe=String(T||"").trim();if(!oe)return;let pe=H.getBoundingClientRect();ee.hidden||Ae(!1),I.classList.contains("open")||(I.classList.add("open"),d.classList.add("chat-is-open"),b.classList.remove("visible")),Qe("user",v||oe);let ne=Ke.reply(oe);We=ne;let Re=ne.tour?.length?x.startTour(ne.tour,pe):null;Re||(Qe("bot",so(ne)),x.start(ne.showcase,ne.displayText||"")),z(ne.chips&&ne.chips.length?ne.chips:be()),Ze(),Re||await kt(ne)}async function kt(T){k(),x.currentStop&&Ct(U,"rest");let v=Ue;Gt(),await new Promise(oe=>{requestAnimationFrame(()=>setTimeout(oe,0)),setTimeout(oe,80)}),!(Te||v!==Ue)&&await pt(T.speechText,{cues:T.cues,cueWords:T.cueWords})}let Ut=()=>{if(!U.guideTravel)if(He)k();else if(d.classList.contains("is-guiding")&&We){let T=x.currentStop||We;pt(T.speechText,{cues:T.cues,cueWords:T.cueWords})}else pt(a.greeting,{defaultEmote:"wave"})};H.onclick=Ut,H.onkeydown=T=>{(T.key==="Enter"||T.key===" ")&&(T.preventDefault(),Ut())},J.onclick=Ut;let dt=()=>{I.classList.remove("open"),d.classList.remove("chat-is-open"),Ze()};we.onclick=()=>{let T=!ee.hidden;T&&Ae(!1);let v=T||!I.classList.contains("open");I.classList.toggle("open",v),d.classList.toggle("chat-is-open",v),v&&(b.classList.remove("visible"),W.children.length||Qe("bot",gt(a.greeting)),B.focus({preventScroll:!0})),Ze()},Z.onclick=dt,I.addEventListener("keydown",T=>{T.key==="Escape"&&(dt(),we.focus())}),D.onclick=()=>{ke=!ke,D.innerHTML=ke?nt.muted:nt.volume,D.title=ke?"Unmute":"Mute",D.setAttribute("aria-label",D.title),D.setAttribute("aria-pressed",String(ke)),ke&&k()},$.onclick=()=>{k(),ee.hidden||Ae(!1),d.classList.add("is-minimized"),Me.focus({preventScroll:!0})},Me.onclick=()=>{d.classList.remove("is-minimized"),$.focus({preventScroll:!0})},j.onsubmit=T=>{T.preventDefault();let v=B.value.trim();v&&(B.value="",Bt=0,rt(v))};let Bt=0,Yt={nx:0,ny:0,active:!0};B.addEventListener("input",()=>{let T=H.getBoundingClientRect(),v=B.getBoundingClientRect();if(!T.width||!v.width)return;let oe=v.left+v.width/2-(T.left+T.width/2),pe=v.top+v.height/2-(T.top+T.height*.42),ne=Math.hypot(oe,pe)||1;Yt.nx=oe/ne*.8,Yt.ny=pe/ne*.8,Bt=performance.now()+1500});let Nt=null;if(["inline","contained"].includes(a.position)&&typeof ResizeObserver=="function"){let T=()=>{d.classList.toggle("is-narrow-host",s.clientWidth<=640),a.position==="contained"&&d.style.setProperty("--bc-host-h",`${s.clientHeight}px`)};T(),Nt=new ResizeObserver(T),Nt.observe(s)}let Kt=typeof IntersectionObserver!="function",ha=typeof IntersectionObserver=="function"?new IntersectionObserver(([T])=>{Kt=T.isIntersecting}):null;ha?.observe(H);function ge(T){if(!Te){if(!document.hidden&&!d.classList.contains("is-minimized")){let v=x.refresh(),oe=H.clientWidth||c.w,pe=Math.min(2,Math.max(window.devicePixelRatio||1,256/oe)),ne=Math.round(oe*pe),Re=Math.round((H.clientHeight||c.h)*pe);(o.width!==ne||o.height!==Re)&&(o.width=ne,o.height=Re);let Le=null;if(He&&le&&Y){let Be=Math.max(0,Y.currentTime-ve);Le=Po(le,Math.min(Be,le.duration),a.voice?.pitchHz||160),Lt(le,Be),ga(U,se,Be,T)}else se&&ye&&(ga(U,se,(performance.now()-ye)/1e3,T),se.next>=se.items.length&&(se=null,ye=0));if(Go(U,T,Le,v||(performance.now()<Bt?Yt:a.eyeTracking?X:null),a.voice?.pitchHz||160),Kt||U.guideTravel){let Be=d.classList.contains("is-guiding"),Tt=Be?{...re,framing:"half",stageShape:"cutout",bgStyle:"transparent"}:re,fe=U.guideTravel?.phase==="walk"?"full":Tt.framing,Ye={framing:fe,smoothFraming:Be,showVoiceWaves:!Be};f.hidden=!0,Fo(o.getContext("2d"),ne,Re,fe===Tt.framing?Tt:{...Tt,framing:fe},U,T,Ye)}}Ne=requestAnimationFrame(ge)}}if(await ot(),M(),(globalThis.requestIdleCallback||(T=>setTimeout(T,250)))(()=>{Te||Ke.warmUp()}),a.chatEnabled&&a.chatStartOpen&&!W.children.length&&Qe("bot",gt(a.greeting)),Ne=requestAnimationFrame(ge),a.autoGreet){let T=Ue;Mt().then(()=>{!Te&&T===Ue&&!We&&!He&&pt(a.greeting,{defaultEmote:"wave"})})}return{hostEl:r,openCustomizer:De,say:(T,v="")=>pt(T,{emote:v}),ask:T=>rt(T),stop:k,emote:(T,v)=>Ct(U,T,v),sound(T,v={}){let oe=String(T||"").trim().toLowerCase().replace(/[^a-z-]/g,"");if(!oe)return Promise.resolve();let pe=oe;return v.intensity!==void 0&&(pe+=` intensity=${String(v.intensity).replace(/[^\w.]/g,"")}`),v.length!==void 0&&(pe+=` length=${String(v.length).replace(/[^\w.]/g,"")}`),v.durationMs>0&&(pe+=` for=${(Number(v.durationMs)/1e3).toFixed(2)}s`),pt(`[${pe}]`)},mood:T=>Dt(U,T),clearChat(){x.end(),k(),We=null,W.replaceChildren(),st.length=0,Ke.resetSession(),z(be());try{sessionStorage.removeItem(At)}catch{}},updateConfig(T={}){let v=JSON.stringify(je()),oe=["name","role","company"].some(ne=>T[ne]!==void 0&&T[ne]!==a[ne]);T.name!==void 0&&(a.name=T.name),T.role!==void 0&&(a.role=T.role),T.company!==void 0&&(a.company=T.company),T.facts!==void 0&&(a.facts={...T.facts||{}});let pe=JSON.stringify(je())!==v;if(T.greeting!==void 0&&(a.greeting=T.greeting),T.renderMode!==void 0&&(a.renderMode=T.renderMode),T.eyeTracking!==void 0&&(a.eyeTracking=T.eyeTracking),T.showCaptions!==void 0&&(a.showCaptions=T.showCaptions),T.chatEnabled!==void 0&&(a.chatEnabled=T.chatEnabled,we.style.display=a.chatEnabled?"":"none",a.chatEnabled||(x.end(),I.classList.remove("open"),d.classList.remove("chat-is-open"))),T.avatar&&(a.avatar={...a.avatar,...T.avatar},wt()),T.allowVisitorCustomization!==void 0&&(a.allowVisitorCustomization=T.allowVisitorCustomization===!0),oe&&!a.sessionId&&(F=Pa(a),ie=null),(oe||T.avatar||T.allowVisitorCustomization!==void 0)&&at(),T.voice)if(Q)try{a.voice=Q.configure(T.voice)}catch{}else if(typeof T.voice=="string"||T.voice.preset||T.voice.gender&&a.voice?.gender&&T.voice.gender!==a.voice.gender)a.voice=T.voice;else{let ne=typeof a.voice=="string"?{preset:a.voice}:a.voice;a.voice={...ne,...T.voice}}if(T.persona!==void 0&&(a.persona=_t(T.persona),Ke.setPersona(a.persona),Dt(U,n())),T.baseBrain!==void 0&&!!T.baseBrain!=(a.baseBrain!==!1)){a.baseBrain=!!T.baseBrain;try{Ke.loadBaseXML(a.baseBrain?co:"")}catch{}}if(pe)try{Ke.setBotProps(je())}catch{}if(T.aimlXml!==void 0&&T.aimlXml!==a.aimlXml){x.end(),a.aimlXml=T.aimlXml;try{Ke.loadXML(a.aimlXml),z(be())}catch{}}bt()},destroy(){if(Te=!0,x.end(),cancelAnimationFrame(Ne),ha?.disconnect(),g?.dispose(),k(),window.removeEventListener("pointermove",Ge),Nt&&Nt.disconnect(),Q)try{Q.free()}catch{}r.remove()}}}var Dr="1.7.0";var Pr=typeof document>"u"?null:document.currentScript,ho=globalThis.__BOT_COMPUTER_AUTO_CONFIG__,Br=globalThis.__BOT_COMPUTER_EMBEDDED_WASM_GZ__,Is=!1;ho&&delete globalThis.__BOT_COMPUTER_AUTO_CONFIG__;Br&&delete globalThis.__BOT_COMPUTER_EMBEDDED_WASM_GZ__;var ca={version:Dr,mount(e={}){return Cr(e,{bindTTSFn:null,embeddedWasmGzBase64:Br,embeddedNeuralGzBase64:Is})}},Kr=globalThis.BotComputer?.runtimes||Object.create(null);ca.runtimes=Kr;Kr["bot-2d-silent-chat.js"]=ca;globalThis.BotComputer||(globalThis.BotComputer=ca);function Gr(){if(ho)return ca.mount(ho);if(!Pr)return;let e=Pr.dataset;if(e.nomount==="true"||e.manual==="true"||!["config","name","aiml","wasm","neural","voiceEngine","autostart","customize","renderMode","speech","chat"].some(a=>e[a]!==void 0))return;let t={};if(e.config)try{t=JSON.parse(e.config)}catch(a){console.warn("[bot.computer] Invalid JSON in data-config:",a)}for(let a of["name","role","company","greeting","position","size","renderMode","voiceEngine"])e[a]&&(t[a]=e[a]);return e.wasm&&(t.wasmUrl=e.wasm),e.neural&&(t.neuralUrl=e.neural),e.aiml&&(t.aimlUrl=e.aiml),e.customize!==void 0&&(t.allowVisitorCustomization=e.customize==="true"),e.chat!==void 0&&(t.chatEnabled=e.chat!=="false"),e.speech!==void 0&&(t.speechEnabled=e.speech!=="false"),e.autogreet!==void 0&&(t.autoGreet=e.autogreet==="true"),ca.mount(t)}typeof document<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Gr,{once:!0}):Gr());})();
