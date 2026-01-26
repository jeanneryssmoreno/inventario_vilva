import Grid, { type GridProps } from '@mui/material/Grid';

// Wrapper para Grid item que resuelve problemas de tipos en MUI
const GridItem = (props: GridProps) => {
    return <Grid {...props} />;
};

export default GridItem;
