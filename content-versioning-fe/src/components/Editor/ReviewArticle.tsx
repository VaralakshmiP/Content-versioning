import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  TextField,
  Grid,
  Box,
} from '@mui/material';
import axios from 'axios';
import { useAuth } from '../../auth/AuthContext';

type Article = {
  _id: string;
  title: string;
  content: string;
  status: string;
  author: string;
};

export default function ReviewArticles() {
  const { user } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);
  const [comments, setComments] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    axios
      .get('http://localhost:3000/articles?status=submitted', {
        headers: { Authorization: `Bearer ${user?.token}` },
      })
      .then((res) => setArticles(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleReview = async (id: string, status: string) => {
    try {
      await axios.patch(
        `http://localhost:3000/article`,
        {
          status,
          editorComment: comments[id],
        },
        {
          headers: { Authorization: `Bearer ${user?.token}` },
        }
      );
      alert('Article reviewed');
      setArticles((prev) => prev.filter((a) => a._id !== id && a.status === 'submitted'));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container sx={{ mt: 6 }}>
      <Typography variant="h5" gutterBottom>
        Review Submitted Articles
      </Typography>
      <Grid container spacing={2}>
        {articles.map((article) => (
          <Grid item xs={12} md={6} key={article._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{article.title}</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {article.content}
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <TextField
                    fullWidth
                    label="Editor Comment"
                    value={comments[article._id] || ''}
                    onChange={(e) =>
                      setComments({ ...comments, [article._id]: e.target.value })
                    }
                    multiline
                  />
                </Box>
                <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleReview(article._id, 'published')}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleReview(article._id, 'rejected')}
                  >
                    Reject
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
