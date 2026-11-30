(function(root){
'use strict';
const SIZE=32,LIMIT=4096,seed=724;
function random(x,z,i){let n=Math.imul(x,374761393)^Math.imul(z,668265263)^Math.imul(i+seed,1274126177);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296}
function biome(x,z){if(z< -48)return 'desert';if(x>96)return 'coast';if(x< -96)return 'highland';if(z>340)return 'forest';return 'meadow'}
const labels={desert:'الصحراء',coast:'الساحل',highland:'الهضاب',forest:'الغابات البعيدة',meadow:'السهول'};
function old(x,z){return x>=-80&&x<80&&z>=-36&&z<324}
function make(cx,cz){const result=[],startX=cx*SIZE,startZ=cz*SIZE;function add(x,y,z,w,h,d,color,solid=false,extra={}){result.push({x,y,z,w,h,d,color,solid,...extra})}
for(let iz=0;iz<8;iz++)for(let ix=0;ix<8;ix++){const x=startX+ix*4+2,z=startZ+iz*4+2;if(old(x,z))continue;const type=biome(x,z),k=iz*8+ix,r=random(cx,cz,k),road=Math.abs(x)<4||Math.abs(z)<4;const colors={desert:['#d6b783','#dfc392'],coast:['#91b86d','#a5c681'],highland:['#83a06c','#91a977'],forest:['#4e9e75','#60b76b'],meadow:['#73c66b','#7ec473']};add(x,-1,z,4,1,4,colors[type][r>.5?1:0],true);if(road){add(x,.015,z,4,.035,4,'#414952');continue}if(r<.13&&type!=='desert'){let h=2+random(cx,cz,k+100)*1.8,id=cx+':'+cz+':'+k;add(x,0,z,.65,h,.65,'#91613a',false,{treeId:id});add(x,h-.2,z,2.7,2.1,2.7,'#309e62',false,{treeId:id});add(x,h+1.2,z,1.7,1.3,1.7,'#47aa66',false,{treeId:id})}else if(r<.16&&type==='desert'){add(x,0,z,.45,1.4,.45,'#419564');add(x+.35,.55,z,.35,.4,.35,'#419564')}else if(r>.95){add(x,0,z,1,.55+random(cx,cz,k+300),1,'#969a91')}}return result}
function sync(x,z,removed){const cx=Math.floor(x/SIZE),cz=Math.floor(z/SIZE),out=[];for(let a=cx-2;a<=cx+2;a++)for(let b=cz-3;b<=cz+3;b++){for(const item of make(a,b))if(!item.treeId||!removed.has(item.treeId))out.push(item)}return out}
root.MarsadChunks={SIZE,LIMIT,biome,labels,old,make,sync};
})(globalThis);