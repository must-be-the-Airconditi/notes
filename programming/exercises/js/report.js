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
const nums = [12, 5, 8, 130, 44];

// 求和
const total = nums.reduce((acc, n) => acc + n, 0);

// 最大值
const max = nums.reduce((acc, n) => Math.max(acc, n), -Infinity);

console.log(total);
console.log(max);

//almost finish!!!
const names = ["aaaa", "b", "cc"];
names.sort((a,b) => a.length - b.length);
console.log(names);
