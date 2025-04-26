import { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import axios from 'axios';
import { useAuth } from '../../auth/AuthContext';

export default function WriteArticle() {
  const { user } = useAuth();
  const [article, setArticle] = useState({
    title: '',
    content: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setArticle({ ...article, [e.target.name]: e.target.value });
  };

  const createArticle = async () => {
    try {
      const res = await axios.post('http://localhost:3000/articles', {
        ...article,
        author: user?.id,
      }, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });
      alert(res.data.message);
    } catch (error) {
      console.error('Failed to create article', error);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h5" gutterBottom>
        Write New Article
      </Typography>
      <Box>
        <TextField
          fullWidth
          label="Title"
          name="title"
          value={article.title}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Content"
          name="content"
          value={article.content}
          onChange={handleChange}
          multiline
          rows={10}
          margin="normal"
        />
        <Button variant="contained" color="primary" onClick={createArticle} sx={{ mt: 2 }}>
          Create Article
        </Button>
      </Box>
    </Container>
  );
}
