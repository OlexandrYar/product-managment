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

export default async function SingleProduct({params}:{params: Promise<{id:string}>}) {
    const {id} = await params;
    const res = await fetch(`http://127.0.0.1:3000/api/getProduct?id=${id}`);
    const product:Product = await res.json();
    return(
        <Typography variant='h1'>{product.brand} {product.model}</Typography>
    );
}