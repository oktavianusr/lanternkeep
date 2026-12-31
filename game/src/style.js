// Which look the game draws: the old flat one, or the painted one ("new"). Old is the default (the owner, 1 January 2027).
// The choice is read once, when the page opens. Pages that always want one look set window.LK_LOOK first.
const KEY='lk-look';
const saved=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
export const OLD=(globalThis.LK_LOOK||saved())!=='new';
export const setLook=name=>{try{localStorage.setItem(KEY,name)}catch{}};
