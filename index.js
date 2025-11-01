const express = require('express')
const axios = require('axios')
const cors = require('cors')
const app = express()
const port = 3000;

app.use(cors());

app.get('/file', async (req, res) => {
  try {
    const { link } = req.query;

    if (!link) {
      throw new Error('400');
    }


    const decodedLink = decodeURI(link);
    const response = await axios.get(decodedLink);
    const { data } = response;
    
    res.json(data);
  } catch (e) {
    if (e.message == '400') {
      res.status(400).send();
      return;
    }

    res.status(500).send(e.message);
  }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
