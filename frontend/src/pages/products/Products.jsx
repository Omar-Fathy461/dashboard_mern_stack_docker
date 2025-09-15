import React from 'react'
import { useGetProductsQuery } from '@store/services/api';
import { Box, Card, useMediaQuery } from '@mui/material';
import Header from '@components/molecules/Header';
import ProductCard from '@components/molecules/ProductCard';
import Loader from '@components/atoms/loader/Loader';

const Products = () => {

    const { data, isLoading } = useGetProductsQuery();
    const isNonMobile = useMediaQuery('(min-width: 1000px)');

    const products = data?.data.products;
    return (
        <Box m="0.5rem 1.5rem">
            <Header title="Products" suptitle="See your list of products" />
            {data || !isLoading ?
                <Box mt="10px"
                    display='grid'
                    gridTemplateColumns='repeat(4, minmax(0, 1fr))'
                    justifyContent="space-between"
                    rowGap="20px" columnGap="1.33%"
                    sx={{ "& > div": { gridColumn: isNonMobile ? undefined : "span 4" } }}
                >
                    {
                        products.map(({ _id, name, price, description, rating, category, supply, state }) => (
                            <ProductCard
                                key={_id}
                                _id={_id}
                                name={name}
                                price={price}
                                description={description}
                                rating={rating}
                                category={category}
                                supply={supply}
                                state={state} />
                        ))
                    }
                </Box> : <Loader />}
        </Box>
    )
}

export default Products;