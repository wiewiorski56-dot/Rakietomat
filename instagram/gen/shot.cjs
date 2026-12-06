const { chromium } = require('playwright');
const jobs = require(process.argv[2]);
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1080,height:(process.argv[3]?+process.argv[3]:1350)}});
 for (const [h,o] of jobs) { await p.goto('file://'+h); await p.screenshot({path:o,type:'jpeg',quality:92}); }
 await b.close(); })();
