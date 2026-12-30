const PALETTES={
 ocean:{
  paving:0xffffff,ceramic:0xe8eff5,metal:0x486479,glass:0xc2d9e9,emission:0x76c8ee,core:0xc8f0ff,
  shard:0xc3ecff,shardGlow:0x4ba6ce,shardRing:0x83bddd,label:'rgba(241,249,255,.96)',ink:'#224e73',
 },
 slate:{
  paving:0xd3e0eb,ceramic:0xc8d5df,metal:0x3c4c61,glass:0xa6bacb,emission:0x91acc7,core:0xe2edf8,
  shard:0xcad9e9,shardGlow:0x6588aa,shardRing:0x91a9c1,label:'rgba(239,244,249,.96)',ink:'#30485f',
 },
 lavender:{
  paving:0xece0ff,ceramic:0xeee4fb,metal:0x675884,glass:0xc9b4f0,emission:0xb794ee,core:0xeee0ff,
  shard:0xe4d6ff,shardGlow:0x9374d0,shardRing:0xb5a0e5,label:'rgba(249,243,255,.96)',ink:'#453764',
 },
};

export function normalizeHallTheme(theme){
 return typeof theme==='string'&&Object.hasOwn(PALETTES,theme)?theme:'ocean';
}

export function hallPalette(theme){
 return PALETTES[normalizeHallTheme(theme)];
}
