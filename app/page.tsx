'use client'
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography  from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function Home() {
  return (
    <Container component="main">
      <Typography variant='h3' component="h1" align='center'>Simple product managment app</Typography>
      <Typography variant='h4' component="h2" align='center'>In this app you can do the following:</Typography>
      <Stack direction="row" spacing={2} sx={{justifyContent:"center"}}>
        <Button variant='contained' href='/products'>See all the products</Button>
        <Button variant='contained' href='/addProduct'>Add a product</Button>
      </Stack>
    </Container>
  )
}
