import Container from '@mui/material/Container';
import {getRedis} from '@/lib/redis';
import Box from '@mui/material/Box';
import Typography  from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default async function Home() {
  const redis = await getRedis();
  return (
    <Container component="main">
      <Typography variant='h3' component="h1" align='center'>{redis.get("home_title")}</Typography>
      <Typography variant='h4' component="h2" align='center'>{redis.get("home_subtitle")}</Typography>
      <Stack direction="row" spacing={2} sx={{justifyContent:"center"}}>
        <Button variant='contained' href='/products'>{redis.get("home_button1")}</Button>
        <Button variant='contained' href='/addProduct'>{redis.get("home_button2")}</Button>
        <Button variant='contained' href='/admin'>{redis.get("home_button3")}</Button>
      </Stack>
    </Container>
  )
}
