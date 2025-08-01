const express = require('express');
const { GrowthBook } = require('@growthbook/growthbook');

const app = express();

// Initialize GrowthBook SDK
const growthbook = new GrowthBook({
  apiHost: 'http://35.173.241.203:3100',
  clientKey: 'sdk-bwLRCVpVLy9cLKw6',
});

app.get('/', async (req, res) => {
  await growthbook.loadFeatures();
  growthbook.setAttributes({
    id: req.query.userId || 'anonymous', // Use query param or default
  });
  const result = growthbook.run({
    key: 'homepage-test',
    variations: ['control', 'new'],
  });
  const message = result.value === 'new'
    ? '<h1>New Welcome Message (A/B Test)!</h1><p>New version.</p>'
    : '<h1>Default Welcome Message (Control)!</h1><p>Default version.</p>';
  res.send(`
    <html>
      <body>
        ${message}
        <p><a href="/?userId=anonymous">Refresh to test</a></p>
      </body>
    </html>
  `);
});

app.listen(4000, () => console.log('App running on port 4000'));
