// The first six proposed monsters: every number and word on sheet 17. Health and hits are for wave 1.
const MONSTERS=[
{id:'hound',name:'Bramble Hound',job:'Hunts you',look:'A guard dog that grew in the rose garden.',where:'Ground',how:'Melee',hp:900,hit:200,speed:3.4,pace:'Very fast',taps:'2',oil:6,
 skill:'Leaves the road when you come close and chases you. It crouches first, then leaps.',shot:'Leaping at you',
 tip:['Dodge the leap','It lands behind you and stands still for a second. Hit it then.'],weak:'Frost tower, and spikes when it is on the road'},
{id:'beetle',name:'Shield Beetle',job:'Blocks your shots',look:'Very brave from the front.',where:'Ground',how:'Melee',hp:3000,hit:260,speed:1.5,pace:'Slow',taps:'6',oil:12,
 skill:'Its shield stops every hit from the front, from you and from towers. Its soft back has no armor.',shot:'The soft back',
 tip:['Get behind it','Dodge past it and use your full combo. It needs 2 seconds to turn around.'],weak:'Towers it has already walked past'},
{id:'slinger',name:'Thistle Slinger',job:'Shoots from far',look:'A prickly weed with good aim.',where:'Ground',how:'Ranged',hp:1000,hit:180,speed:2,pace:'Medium',taps:'3',oil:6,
 skill:'Stops 8 steps away and slings a thorn ball. A red ring on the floor shows where it will land.',shot:'Slinging a thorn ball',
 tip:['Step out of the ring','Then close in. It cannot shoot when you stand next to it.'],weak:'Bolt tower, and anything up close'},
{id:'priest',name:'Candle Priest',job:'Heals the others',look:'Melting, but still helpful.',where:'Ground',how:'Ranged',hp:1600,hit:140,speed:1.6,pace:'Slow',taps:'3',oil:12,
 skill:'Every 6 seconds it heals monsters within 5 steps by 15% of their health. It also throws slow drops of hot wax at you.',shot:'Healing its friends',
 tip:['Beat it first','Any hit from you stops the healing. It walks behind the crowd, so send your dragon blast down the line.'],weak:'Cannon, dragon blast'},
{id:'bats',name:'Soot Bats',job:'Dive in turns',look:'They live in the chimney. They come as four.',where:'Flying',how:'Melee',hp:500,each:1,hit:100,speed:3.2,pace:'Very fast',taps:'2',oil:2,
 skill:'They circle over your head, then dive one after another. Each one squeaks before it dives.',shot:'One dives, three wait',
 tip:['Sweep as they dive','Your sweep can catch a diving bat. In the air, only your shots reach them.'],weak:'Bolt tower; later Storm Bell and Moth Roost'},
{id:'wisp',name:'Ember Wisp',job:'Burns the floor',look:'A small flame with a big temper.',where:'Flying',how:'Ranged',hp:1100,hit:220,speed:2.1,pace:'Medium',taps:'3',oil:9,
 skill:'Floats out of reach and spits a fireball. Where it lands, the floor burns for 4 seconds: 60 damage each second you stand in it.',shot:'Spitting fire',
 tip:['Keep moving','Shoot it while you walk. The fire patch does not hurt towers.'],weak:'Bolt tower, Frost tower'}];
if(typeof module!=='undefined')module.exports={MONSTERS};
