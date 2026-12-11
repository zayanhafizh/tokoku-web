"use client";

import { Grid, GridCol, Stack } from "@mantine/core";
import { IconCash } from "@tabler/icons-react";
import { useState } from "react";
import PageTitle from "../../../_components/PageTitle/PageTitle";
import RequireWorkspace from "../../../_components/RequireWorkspace/RequireWorkspace";
import { Business } from "../../../../_types/tokoku/business.type";
import { Product } from "../../../../_types/tokoku/product.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { CartItem } from "../../pos.type";
import PosCart from "../PosCart/PosCart";
import PosProductGrid from "../PosProductGrid/PosProductGrid";
import classes from "./PosView.module.css";

export default function PosView() {
  return (
    <Stack>
      <PageTitle icon={<IconCash size={28} />} title="Kasir" subtitle="Transaksi penjualan" />

      <RequireWorkspace requireStore>
        {({ business, store }) => <PosContent key={store.id} business={business} store={store} />}
      </RequireWorkspace>
    </Stack>
  );
}

function PosContent({ business, store }: { business: Business; store: Store }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...current, { product, qty: 1, discount: 0 }];
    });
  };

  return (
    <Grid gap="md" className={cart.length > 0 ? classes.withMobileBar : undefined}>
      <GridCol span={{ base: 12, md: 7, lg: 8 }}>
        <PosProductGrid business={business} store={store} onSelect={addToCart} />
      </GridCol>
      <GridCol span={{ base: 12, md: 5, lg: 4 }}>
        <PosCart business={business} store={store} cart={cart} onCartChange={setCart} />
      </GridCol>
    </Grid>
  );
}
