const servers = [
  { host: "example.1", online: 114514 },
  { host: "example.2", online:12 },
  { host: "example.3", online:125 },
];
const hot = servers
  .filter(s => s.online > 100)
   .map(s => `${s.host}（${s.online} 人）`);
const players = ["Alex", "Steve", "Notch"];
const upper = players.map(p => p.toUpperCase());
console.log(hot);
console.log(upper);
