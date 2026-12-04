export const dynamic = "force-dynamic";
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography  from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid  from '@mui/material/Grid';
import { Card, CardActions, CardContent, CardMedia } from '@mui/material';
type Product ={
    id:string;
    brand:string;
    model:string;
    price:number;
    description:string;
    image:string;
}

export default async function AllProducts(){
    const res = await fetch("http://127.0.0.1:3000/api/getAll");
    const products : Product[] = await res.json();
    return(
        <Container component="main">
             <Typography variant='h3' component="h1" align='center'>List of all products available in the database</Typography>
             <Grid container spacing={3}sx={{justifyContent:"center"}}>
                {products.map((product)=>(
                    <Grid key={product.id}  size={{xs:12,sm:6,md:4}}>
                        <Card sx={{height:"100%",display:'flex',flexDirection:'column'}}>
                            <CardContent>
                                <CardMedia component="img" image={product.image}/>
                                <Typography variant='h5' component="h2">{product.brand} {product.model}</Typography>
                                <Typography component="p">{product.description}</Typography>
                                <Typography variant='h5' component="h2">price: €{product.price}</Typography>

                            </CardContent>
                            <CardActions>
                                <Button variant='contained' href={`/products/info/${product.id}`}>info</Button>
                                <Button variant='contained' href={`/products/edit/${product.id}`}>edit</Button>
                            </CardActions>
                        </Card>
                    </Grid>
                    
                ))}
             </Grid>
        </Container>
    );
}