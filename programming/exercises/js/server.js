const servers = ["mc.hypixel.net", "play.cubecraft.net",        
"offline.example"];
for (const server of servers) {
  if (server.includes("offline")) continue; //continue use for skip loop when the string have offline
  console.log(server);
}
  
