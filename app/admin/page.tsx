export const dynamic = "force-dynamic";
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import LineChart from "@/components/lineChart";

type Product = {
    id: string;
    brand: string;
    model: string;
    price: number;
    description: string;
    image: string;
}

export default async function AdminPage() {
    const res = await fetch("http://127.0.0.1:3000/api/getAll");
    const products: Product[] = await res.json();

    const counts: Record<string, number> = {};
    for (const product of products) {
        if (counts[product.brand] === undefined) {
            counts[product.brand] = 0;
        }
        counts[product.brand] = counts[product.brand] + 1;
    }

    const chart = {
        type: "bar",
        data: {
            labels: Object.keys(counts),
            datasets: [{
                label: "Laptops per brand",
                data: Object.values(counts),
                backgroundColor: ["#1976d2", "#e53935", "#43a047", "#fb8c00", "#8e24aa"],
            }],
        },
    };

    const chartUrl = "https://quickchart.io/chart?c=" + encodeURIComponent(JSON.stringify(chart));

    return (
        <Container component="main" sx={{ py: 4 }}>
            <Typography component="h1" variant='h3' align='center'>Admin page</Typography>
            <Typography component="h2" variant='h4' align='center'>Performance</Typography>
            <Grid container spacing={4} sx={{ mt: 2 }}>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Typography component="p">Chart using QuickChart API</Typography>
                    <img src={chartUrl} alt="Number of laptops per brand" style={{ width: "100%" }} />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Typography component="p">Chart using Chart.js</Typography>
                    <LineChart labels={Object.keys(counts)} values={Object.values(counts)} />
                </Grid>
            </Grid>
        </Container>
    );
}