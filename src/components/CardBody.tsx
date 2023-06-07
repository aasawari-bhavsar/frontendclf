import Box from "@mui/material/Box";

type CardBodyProps = {
  children?: React.ReactNode;
  withHeader: boolean;
};

const CardBody = (props: CardBodyProps) => {
  const { children, withHeader } = props;
  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        mt: withHeader ? 2 : 12,
        ml: withHeader ? 0 : 2,
        mr: 2,
        mb: 8,
        borderRadius: 2,
        boxShadow: 1,
        borderColor: "grey.500",
        minWidth: "75rem",
      }}
    >
      {children}
    </Box>
  );
};

export default CardBody;
