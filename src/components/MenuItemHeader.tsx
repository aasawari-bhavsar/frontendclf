import Typography from "@mui/material/Typography";

interface MenuItemHeaderProps {
  open: boolean;
  title: string;
}

const MenuItemHeader: React.FC<MenuItemHeaderProps> = (props) => {
  return (
    <Typography
      sx={{
        px: 2.5,
        pt: 1,
        pb: 0.5,
        fontWeight: "small",
        fontSize: "0.8rem",
        color: "grey.500",
        opacity: props.open ? 1 : 0,
      }}
    >
      {props.title}
    </Typography>
  );
};

export default MenuItemHeader;
