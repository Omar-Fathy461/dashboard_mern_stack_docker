import React, { useState } from 'react';
import { useTheme, Card, CardActions, CardContent, Button, Typography, Rating, Collapse } from '@mui/material';



const ProductCard = ({ _id, name, price, description, rating, category, supply, state }) => {

    const theme = useTheme();
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <Card sx={{ backgroundImage: 'none', backgroundColor: theme.palette.background.alt, borderRadius: "0.55rem" }}>
            <CardContent>
                <Typography sx={{ fontSize: '14' }} color={theme.palette.secondary[700]} gutterBottom>
                    {category}
                </Typography>
                <Typography component="div" variant='h5'>
                    {name}
                </Typography>
                <Typography sx={{ mb: '1.5rem' }} color={theme.palette.secondary[400]}>
                    ${Number(price).toFixed(2)}
                </Typography>
                <Rating value={rating} readOnly />
                <Typography variant='body2'>
                    {description}
                </Typography>
            </CardContent>
            <CardActions>
                <Button variant='primary' size='small' onClick={() => setIsExpanded(!isExpanded)}>
                    See More
                </Button>
            </CardActions>
            <Collapse in={isExpanded} timeout="auto" unmountOnExit color={theme.palette.neutral[200]}>
                <CardContent>
                    <Typography>Id: {_id}</Typography>
                    <Typography>Supply Left: {supply}</Typography>
                    <Typography>Yearly Sales This Year: {state.yearlySalesTotal}</Typography>
                    <Typography>Yearly Units Sold This Year: {state.yearlyTotalSoldUnits}</Typography>
                </CardContent>
            </Collapse>
        </Card>
    )
}

export default ProductCard