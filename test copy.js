const dns = require("dns").promises;

(async () => {
  try {
    const a = await dns.resolve4("google.com");
    console.log(a);
  } catch (e) {
    console.error("resolve4:", e);
  }

  try {
    const s = await dns.resolveSrv("_mongodb._tcp.cluster0.hx6muj8.mongodb.net");
    console.log(s);
  } catch (e) {
    console.error("resolveSrv:", e);
  }
})();