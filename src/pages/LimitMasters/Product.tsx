import { Box } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useSnackbar } from "notistack";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import { AddLimitCard } from "../../components";
import { useAppDispatch, useDocumentTitle } from "../../hooks";
import {
  setHeader,
  setLimitNames,
  setLoading,
  resetAddLimitMaster,
} from "../../store";
import {
  ClientType,
  LimitNamesData,
  ProductDataType,
  ProductType,
} from "./types";

const Product = () => {
  const [product, setProduct] = React.useState<string>("");
  const [productType, setProductType] = React.useState<string>("");
  const [client, setClient] = React.useState<string>("");
  const [products, setProducts] = React.useState<ProductDataType[]>([]);
  const [productTypes, setProductTypes] = React.useState<ProductType[]>([]);
  const [clients, setClients] = React.useState<ClientType[]>([]);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { enqueueSnackbar } = useSnackbar();

  useDocumentTitle("Limit Masters");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    dispatch(setLoading({ isLoading: true }));

    dispatch(setLoading({ isLoading: false }));
    enqueueSnackbar("Rule Added Successfully !", { variant: "success" });
    navigate("/limit-masters");
    dispatch(resetAddLimitMaster());
  };

  const handleChange = (event: SelectChangeEvent) => {
    const name = event.target.name;
    if (name === "product-select") {
      setProduct(event.target.value as string);
    } else if (name === "product-type-select") {
      setProductType(event.target.value as string);
    } else if (name === "client-select") {
      setClient(event.target.value as string);
    }
  };

  React.useEffect(() => {
    const navData = {
      selected: "limit-masters",
      header: "Product",
      subheader: "Limit Management - Limit Master - Product",
    };

    dispatch(setHeader(navData));
  }, [dispatch]);

  React.useEffect(() => {
    const limitNames: LimitNamesData[] = [
      { ClLimitId: 1, ClLimitName: "5.1.1 EC Country Limit" },
      { ClLimitId: 2, ClLimitName: "5.1.2 Long-term Risk Country Limit" },
      { ClLimitId: 3, ClLimitName: "5.1.3 Nominal Country Limit" },
      { ClLimitId: 4, ClLimitName: "5.1.4 EC Sector Limit" },
      { ClLimitId: 5, ClLimitName: "5.1.5 EC Sub-Sector Limit" },
      { ClLimitId: 6, ClLimitName: "5.1.6 Country/Sector EC Limit" },
    ];
    dispatch(setLimitNames({ limitNames: limitNames }));
    const products: ProductDataType[] = [
      { ClProdId: 1, ClProdName: "Debt Security" },
      { ClProdId: 2, ClProdName: "Equity Investments" },
      { ClProdId: 3, ClProdName: "Guarantee" },
      { ClProdId: 4, ClProdName: "Loan" },
      { ClProdId: 5, ClProdName: "Quasi Equity Investments" },
    ];
    setProducts(products);
    const productType: ProductType[] = [
      { ClProdTypeId: 1, ClProdTypeName: "TFFP" },
      { ClProdTypeId: 2, ClProdTypeName: "GUARANTEES" },
      { ClProdTypeId: 3, ClProdTypeName: "EQUITY" },
      { ClProdTypeId: 4, ClProdTypeName: "QUASIEQUITY" },
      { ClProdTypeId: 5, ClProdTypeName: "LOAN" },
    ];
    setProductTypes(productType);
    const client: ClientType[] = [
      { ClClientId: 1, ClClientName: "AMERICAN TEXTIL S.A", ClRating: "B-" },
      { ClClientId: 2, ClClientName: "AUTOPISTA URBANAS S.A.", ClRating: "A+" },
      {
        ClClientId: 3,
        ClClientName: "BANCO DE AMERICA CENTRAL S.A.",
        ClRating: "C",
      },
      {
        ClClientId: 4,
        ClClientName: "Houston Casualty Co. (HCCo)",
        ClRating: "Impaired",
      },
      {
        ClClientId: 5,
        ClClientName: "Liberty Mutual Insurance Europe SE",
        ClRating: "A",
      },
      {
        ClClientId: 6,
        ClClientName: "Banco de la Produccion S.A. Produbanco",
        ClRating: "B",
      },
    ];
    setClients(client);
  }, [dispatch]);

  return (
    <AddLimitCard title="Add Product Limit" handleSubmit={handleSubmit}>
      <Box sx={{ p: 2, mt: 1, flexDirection: "row" }}>
        <FormControl>
          <InputLabel id="product-label">Product</InputLabel>
          <Select
            labelId="product-label"
            id="product-select"
            name="product-select"
            value={product}
            label="Product"
            onChange={handleChange}
            sx={{ minWidth: "22rem", maxWidth: "22rem", mr: 2 }}
            required
          >
            {products.map((product) => (
              <MenuItem key={product.ClProdId} value={product.ClProdName}>
                {product.ClProdName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel id="product-type-label">Product Type</InputLabel>
          <Select
            labelId="product-type-label"
            id="product-type-select"
            name="product-type-select"
            value={productType}
            label="Product Type"
            onChange={handleChange}
            sx={{
              minWidth: "22rem",
              maxWidth: "22rem",
              mr: 2,
            }}
          >
            {productTypes.map((productType) => (
              <MenuItem
                key={productType.ClProdTypeId}
                value={productType.ClProdTypeName}
              >
                {productType.ClProdTypeName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <InputLabel id="client-label">Client</InputLabel>
          <Select
            labelId="client-label"
            id="client-select"
            name="client-select"
            value={client}
            label="Client"
            onChange={handleChange}
            sx={{
              minWidth: "22rem",
              maxWidth: "22rem",
              mr: 2,
            }}
          >
            {clients.map((client) => (
              <MenuItem key={client.ClClientId} value={client.ClClientName}>
                {client.ClClientName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </AddLimitCard>
  );
};

export default Product;
