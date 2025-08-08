const express=require('express');
const fs=require('fs');
const app=express();

app.get('/posts/:id', (req, res) => {
    const postId = req.params.id;
    res.send(`Post ID: ${postId}`);
});
app.get('/posts', (req, res) => {
    fs.readFile('posts.json', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading posts file:', err);
            res.status(500).send('Internal Server Error');
            return;
        }
        try {
            const posts = JSON.parse(data);
            res.json(posts);
        } catch (parseError) {
            console.error('Error parsing posts data:', parseError);
            res.status(500).send('Internal Server Error');
        }
    });
}); 
app.get('/', (req, res) => {
  res.send('Hello HSBC!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});