const https = require('https');
const fs = require('fs');
const path = require('path');

const urls = [
  'https://www.figma.com/api/mcp/asset/02da8605-e537-44d2-aaf3-ab40bb1de6c7',
  'https://www.figma.com/api/mcp/asset/06106c6c-3608-486d-88e3-73b592d2d44d',
  'https://www.figma.com/api/mcp/asset/0b1aa598-553c-4ba1-9ae4-68882ecaaafc',
  'https://www.figma.com/api/mcp/asset/0b2647c3-3e9e-4592-a429-aa06b9e7960d',
  'https://www.figma.com/api/mcp/asset/0c279f4d-fd36-4bde-92f2-72201f9b054d',
  'https://www.figma.com/api/mcp/asset/1009085f-1fcf-4d3d-b93f-8672a57049e1',
  'https://www.figma.com/api/mcp/asset/107f600d-e321-4533-b28a-e2625a5c0c3e',
  'https://www.figma.com/api/mcp/asset/11cdc426-8f25-4108-9e0e-8f8ea3656079',
  'https://www.figma.com/api/mcp/asset/140404b6-8731-489f-a9d6-cb886cce7ef8',
  'https://www.figma.com/api/mcp/asset/176bcdf9-1e94-4748-ae92-a2710f2bd45f',
  'https://www.figma.com/api/mcp/asset/187fd455-1f47-4d9b-990e-d0e7cb06e089',
  'https://www.figma.com/api/mcp/asset/195725a2-e04d-49d9-aefb-4a57647f371f',
  'https://www.figma.com/api/mcp/asset/20da8605-e537-44d2-aaf3-ab40bb1de6c7',
  'https://www.figma.com/api/mcp/asset/247c32bf-736e-4c3b-b2fd-b35d90917180',
  'https://www.figma.com/api/mcp/asset/2af548b1-1883-4f55-a6ec-6480a2b61a53',
  'https://www.figma.com/api/mcp/asset/3247f3e5-5196-4840-a54d-e876233fa8e6',
  'https://www.figma.com/api/mcp/asset/36873bbb-eb65-4178-83af-dbe0044be520',
  'https://www.figma.com/api/mcp/asset/3abc6078-1cc3-4cb1-90b1-671f2f7a23ec',
  'https://www.figma.com/api/mcp/asset/45b9dc06-c991-43a5-8afe-37d0df32bfa9',
  'https://www.figma.com/api/mcp/asset/4929ce66-3cb1-4b11-b265-7957898d4503',
  'https://www.figma.com/api/mcp/asset/53092936-2e60-4cc2-bbf0-1caafd87d810',
  'https://www.figma.com/api/mcp/asset/5332a40e-4266-4a5e-961d-2184032f318e',
  'https://www.figma.com/api/mcp/asset/563410ec-9adb-4b78-aa93-8b09ea4ecb5b',
  'https://www.figma.com/api/mcp/asset/592375f5-4355-4637-b3d4-88d5909b7e05',
  'https://www.figma.com/api/mcp/asset/5bdffae7-4801-4613-aa87-bc434baf4c20',
  'https://www.figma.com/api/mcp/asset/61da691c-bfe5-4da7-a499-c38aa4bb1bfe',
  'https://www.figma.com/api/mcp/asset/658273a0-9ef9-44c7-a27d-5ff941858b0f',
  'https://www.figma.com/api/mcp/asset/688ac31d-db20-4c97-a0b3-3a50141e39d2',
  'https://www.figma.com/api/mcp/asset/6e7f35b4-698d-4cbc-8548-89e49d2d6816',
  'https://www.figma.com/api/mcp/asset/6ef5e026-c3f5-4d68-8cef-61f1f26595e6',
  'https://www.figma.com/api/mcp/asset/70b78063-dec5-47b7-ab7f-6d64924e62f2',
  'https://www.figma.com/api/mcp/asset/77d189e9-8543-4ce7-a325-a2f611557807',
  'https://www.figma.com/api/mcp/asset/79d0ae89-f227-469e-a1ba-190aa9838ce4',
  'https://www.figma.com/api/mcp/asset/8fbab105-96a1-4253-b080-1baf4b5c41cf',
  'https://www.figma.com/api/mcp/asset/98e35950-ca54-4a2d-bbdb-4d69c7d59b55',
  'https://www.figma.com/api/mcp/asset/9b4413e5-b5c7-4fdf-b0f7-4ab35ead404a',
  'https://www.figma.com/api/mcp/asset/9baa89f9-f5fc-400e-a1a8-f204d0818824',
  'https://www.figma.com/api/mcp/asset/9cba60db-a368-4e1a-98b2-fa86ccc6a511',
  'https://www.figma.com/api/mcp/asset/a34ee6bd-bfa2-42ca-a048-b82d5f7826e7',
  'https://www.figma.com/api/mcp/asset/a3d8d6f5-e399-4108-be4b-06175be4e067',
  'https://www.figma.com/api/mcp/asset/b3a1c109-b8ea-41d7-87ba-9d330ceee1eb',
  'https://www.figma.com/api/mcp/asset/b431fc3e-ba32-44d7-a786-a3db546cba84',
  'https://www.figma.com/api/mcp/asset/b562d5af-68a9-4bc0-ad7c-672d01185b32',
  'https://www.figma.com/api/mcp/asset/bdd4dc24-5b5f-4d23-93d7-feff0d68bbc7',
  'https://www.figma.com/api/mcp/asset/bf795d56-9fa9-447a-b6d4-59905ec7c322',
  'https://www.figma.com/api/mcp/asset/c2ee39b3-65c5-4635-9800-648fb222e65b',
  'https://www.figma.com/api/mcp/asset/c308e758-2811-46c3-9290-95da4a7d1345',
  'https://www.figma.com/api/mcp/asset/c348959e-c344-4364-a26b-cb7cea53efb3',
  'https://www.figma.com/api/mcp/asset/cb368967-a169-4d18-92e8-ec5e09dce872',
  'https://www.figma.com/api/mcp/asset/cd28bb20-47be-40bb-98b0-22fd5cbd9883',
  'https://www.figma.com/api/mcp/asset/cd8b68fe-75a9-4975-a2fa-90855362c910',
  'https://www.figma.com/api/mcp/asset/cf9379e3-8645-4a45-a76c-d42a9798e879',
  'https://www.figma.com/api/mcp/asset/d7c95026-862c-45a4-8c3b-ec2c776d28b3',
  'https://www.figma.com/api/mcp/asset/d7ee9b6e-0d7d-4d83-8b29-2c3c129c89b0',
  'https://www.figma.com/api/mcp/asset/d903a098-2838-4f77-b87d-c3eb5ce43b80',
  'https://www.figma.com/api/mcp/asset/dd963602-a47b-4713-bfe1-488f9a3d944b',
  'https://www.figma.com/api/mcp/asset/e1c5f0ff-2ee8-47ab-8116-89573de828de',
  'https://www.figma.com/api/mcp/asset/e4fa9311-c1e2-47a1-b334-1af7e23d4dcf',
  'https://www.figma.com/api/mcp/asset/e54df09c-00ee-4aa4-86d0-d93efacf775d',
  'https://www.figma.com/api/mcp/asset/e9558bd4-2d0c-423f-8b31-e1fd3575ff7a',
  'https://www.figma.com/api/mcp/asset/ea278d43-25a7-482b-a0b5-ad8560b64b61',
  'https://www.figma.com/api/mcp/asset/eee9f18f-ef12-45da-b08c-2087af8cb78f',
  'https://www.figma.com/api/mcp/asset/ef0e2595-ae3a-4867-a047-8b19294807e0',
];

const outDir = path.join(__dirname, 'icon', 'figma');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const mapping = {};
let done = 0;
const skipped = [];

function download(url) {
  return new Promise((resolve) => {
    const id = url.split('/').pop();
    const tmpFile = path.join(outDir, id + '.tmp');

    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode === 404) {
        console.log(`SKIP 404: ${id}`);
        skipped.push(url);
        resolve(null);
        return;
      }
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        // follow redirect
        https.get(res.headers.location, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res2) => {
          const ct = res2.headers['content-type'] || '';
          const ext = ct.includes('svg') ? '.svg' : ct.includes('png') ? '.png' : ct.includes('webp') ? '.webp' : '.png';
          const outFile = path.join(outDir, id + ext);
          const ws = fs.createWriteStream(outFile);
          res2.pipe(ws);
          ws.on('finish', () => {
            mapping[url] = `./icon/figma/${id}${ext}`;
            console.log(`OK: ${id}${ext}`);
            resolve(mapping[url]);
          });
        }).on('error', () => { skipped.push(url); resolve(null); });
        return;
      }
      const ct = res.headers['content-type'] || '';
      const ext = ct.includes('svg') ? '.svg' : ct.includes('png') ? '.png' : ct.includes('webp') ? '.webp' : '.png';
      const outFile = path.join(outDir, id + ext);
      const ws = fs.createWriteStream(outFile);
      res.pipe(ws);
      ws.on('finish', () => {
        mapping[url] = `./icon/figma/${id}${ext}`;
        console.log(`OK: ${id}${ext}`);
        resolve(mapping[url]);
      });
    });
    req.on('error', () => { skipped.push(url); resolve(null); });
  });
}

(async () => {
  // download 5 at a time
  for (let i = 0; i < urls.length; i += 5) {
    await Promise.all(urls.slice(i, i + 5).map(download));
  }

  // write mapping JSON
  fs.writeFileSync(path.join(__dirname, 'figma-asset-map.json'), JSON.stringify(mapping, null, 2));
  console.log(`\nDone. Downloaded: ${Object.keys(mapping).length}, Skipped: ${skipped.length}`);
  if (skipped.length) console.log('Skipped URLs:\n' + skipped.join('\n'));
})();
