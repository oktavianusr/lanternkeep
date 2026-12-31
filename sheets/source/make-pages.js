// Writes monsters.md and towers.md from the numbers and words in monsters.js, defenses.js and the game. Run after changing any of them.
const fs=require('fs'),path=require('path'),{MONSTERS}=require('./monsters.js'),{DEFENSES,TODAY,TEAMS,costs}=require('./defenses.js');
const game=fs.readFileSync(path.join(__dirname,'../../game/src/fight.js'),'utf8'),has=n=>game.includes(`name:'${n}'`),big=n=>n.toLocaleString('en');
const img=(n,w,alt='')=>`<img src="source/img/${n}.webp" width="${w}" alt="${alt}">`,out=(n,s)=>fs.writeFileSync(path.join(__dirname,'..',n),s.trim()+'\n');
const both=n=>`${img(n+'-old',120,'Old look')}${img(n+'-new',120,'New look')}`;
const NOTE='<!-- Written by source/make-pages.js. Change the words and numbers in source/, not here. -->';

const inGame=MONSTERS.filter(m=>has(m.id==='bats'?'Soot Bat':m.name)),waiting=MONSTERS.filter(m=>!inGame.includes(m));
const row=m=>`| ${img(m.id+'0',150,m.name)} | **${m.name}**<br>${m.where}, ${m.how.toLowerCase()}${m.boss?', mini boss':''}<br><br>**${m.job}.** ${m.look} | Health ${big(m.hp)}${m.each?' each':''}<br>Hits for ${m.hit}<br>Pays ${m.oil} oil${m.each?' each':''}<br>${m.pace} | ${m.skill}<br><br>**${m.tip[0]}.** ${m.tip[1]}<br><br>**Weak against:** ${m.weak} |`;
const head='| | Monster | Numbers | What it does, and how to beat it |\n|---|---|---|---|';
const shroom=[['small',1200,160,6,'Fast enough to swarm. The first thing you meet.'],['medium',1800,240,9,'A little slower, a little tougher.'],['big',8400,500,40,'The mini boss of every wave. The boss of wave 6 is this one with twice the health. Jump over its hit.']];
if(shroom.some(([,hp])=>!game.includes('hp:'+hp)))throw new Error('the mushrooms changed in fight.js: update them here');
out('monsters.md',`${NOTE}
# Monsters

One job: every monster on one page. Numbers are for wave 1, where your hero has 2,000 health. Monsters never damage towers.

## In the game now: ${shroom.length+inGame.length}

**Old look** (the game starts with this one)

![The nine monsters in the old look](monsters/in-the-game-old.jpg)

**New look**

![The nine monsters in the new look](monsters/in-the-game-new.jpg)

### Mushrooms

| Old and new look | Monster | Numbers | What it does |
|---|---|---|---|
${shroom.map(([n,hp,hit,oil,t])=>`| ${both('mushroom-'+n)} | **${n[0].toUpperCase()+n.slice(1)} mushroom** | Health ${big(hp)}<br>Hits for ${hit}<br>Pays ${oil} oil | ${t} |`).join('\n')}

### On the ground

${head}
${inGame.filter(m=>m.where==='Ground').map(row).join('\n')}

### Flying

${head}
${inGame.filter(m=>m.where==='Flying').map(row).join('\n')}

## Drawn, not in the game yet: ${waiting.length}

Chaos levels bring five of them, in this order: Jam Blob, Web Weaver, Cellar Troll, Hush Owl, Stone Gargoyle.

${head}
${waiting.map(row).join('\n')}

## All fourteen on one sheet

[Open the full sheet](monsters/17-monsters.jpg)
`);

const lv=(d,k,name,text,price)=>`${img(d.id+k,130,name)}<br>**${name}**<br>${text}<br>${price} oil`;
const tower=d=>{const c=costs(d.price);return `### ${d.name}

**${d.job}.** ${d.look} ${d.skill}

| Level 1 | Level 2 | Level 3, choice A | Level 3, choice B |
|---|---|---|---|
| ${lv(d,0,d.name,d.stats.map(s=>s.join(': ')).join('<br>'),c.l1)} | ${lv(d,1,d.l2[0],d.l2[1],c.l2)} | ${lv(d,2,d.a[0],`${d.a[1]}. ${d.a[2]}`,c.l3)} | ${lv(d,3,d.b[0],`${d.b[1]}. ${d.b[2]}`,c.l3)} |

- **Where:** ${d.where.toLowerCase()}. ${d.space} space. Hits: ${d.hits.toLowerCase()}.
- **Your hero:** ${d.hero[0].toLowerCase()}. ${d.hero[1]}
- **Good against:** ${d.good}. **Weak:** ${d.bad}.
`};
const now=DEFENSES.filter(d=>has(d.name)),later=DEFENSES.filter(d=>!now.includes(d)),DOES={bolt:['225 damage','One fast shot at a time.'],frost:['125 damage','Slows a monster for 2 seconds.'],cannon:['500 damage','Hits every monster around the target. Not flying ones.'],spikes:['150 damage','Goes on the road and hurts everyone who walks over it. Not flying ones.']};
for(const t of TODAY)if(!new RegExp(`${t.id}:\\{name:'${t.name}',price:${t.price},.*dmg:${parseInt(DOES[t.id][0])},`).test(game))throw new Error(t.name+' changed in fight.js: update it here');
out('towers.md',`${NOTE}
# Towers

One job: every tower and trap on one page. Oil pays for them: you start with 400 and have 12 space.

## In the game now: ${TODAY.length+now.length}

**Old look** (the game starts with this one)

![The seven towers in the old look](towers/in-the-game-old.jpg)

**New look**

![The seven towers in the new look](towers/in-the-game-new.jpg)

### The first four

| Old and new look | Tower | Level 1 | What it does |
|---|---|---|---|
${TODAY.map(t=>`| ${both(t.id)} | **${t.name}** | ${t.price} oil, ${t.space} space<br>${DOES[t.id][0]} | ${DOES[t.id][1]} |`).join('\n')}

Level 2 adds 60% damage and level 3 another 100%. Choices for level 3 are designed but not built: ${TODAY.map(t=>`${t.name}: ${t.a[0]} or ${t.b[0]}`).join('; ')}.

${now.map(tower).join('\n')}
## Designed, not in the game yet: ${later.length}

${later.map(tower).join('\n')}
## Teams to try

| Team | Towers | Why | Weak side |
|---|---|---|---|
${TEAMS.map(t=>`| **${t.name}**<br>${t.tag} | ${t.ids.map(i=>[...DEFENSES,...TODAY].find(d=>d.id===i).name).join(', ')} | ${t.why} | ${t.weak} |`).join('\n')}

## The original sheets

[Overview](towers/10-defenses.jpg) · [Tar Pot and Boar Gate](towers/11-tar-pot-boar-gate.jpg) · [Storm Bell and Mimic Chest](towers/12-storm-bell-mimic-chest.jpg) · [Dragon Bellows and Ember Lens](towers/13-dragon-bellows-ember-lens.jpg) · [War Drum and Moth Roost](towers/14-war-drum-moth-roost.jpg) · [Combos, teams and prices](towers/15-defense-combos-and-prices.jpg) · [Clockwork Knight](towers/18-clockwork-knight.jpg) · [Flat and painted side by side](towers/20-painted-defenses.jpg)
`);
console.log('monsters.md and towers.md written');
