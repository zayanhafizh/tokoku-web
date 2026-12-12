"use client";

import {
  ActionIcon,
  Box,
  Button,
  Card,
  Divider,
  Group,
  NumberInput,
  Select,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import { IconShoppingCartOff, IconTrash } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { useListQuery } from "../../../../_hooks/query/use-list-query";
import RupiahInput from "@/app/_components/RupiahInput/RupiahInput";
import NoData from "@/app/_components/NoData/NoData";
import { Business } from "../../../../_types/tokoku/business.type";
import { Store } from "../../../../_types/tokoku/store.type";
import { formatRupiah, toNumber } from "../../../../_helpers/number.helper";
import { CartItem } from "../../pos.type";
import PosCheckoutModal from "../PosCheckoutModal/PosCheckoutModal";
import classes from "./PosCart.module.css";

type Props = {
  business: Business;
  store: Store;
  cart: CartItem[];
  onCartChange: (cart: CartItem[]) => void;
};

export default function PosCart({ business, store, cart, onCartChange }: Props) {
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [customerSearch, setCustomerSearch] = useState("");
  const [discount, setDiscount] = useState<number | string>(0);
  const [tax, setTax] = useState<number | string>(0);
  const [debouncedCustomerSearch] = useDebouncedValue(customerSearch, 300);
  const cardRef = useViewportFitOffset<HTMLDivElement>();

  const customerQuery = useListQuery({
    service: "customer",
    filter: {
      page: 1,
      perPage: 20,
      businessId: business.id,
      ...(debouncedCustomerSearch
        ? { name: { contains: debouncedCustomerSearch, mode: "insensitive" } }
        : {}),
    },
  });

  const lineSubtotal = (item: CartItem) => toNumber(item.product.price) * item.qty;
  const subtotal = cart.reduce((sum, item) => sum + lineSubtotal(item), 0);
  const total = Math.max(subtotal - toNumber(discount) + toNumber(tax), 0);

  const updateItem = (productId: string, patch: Partial<CartItem>) => {
    onCartChange(
      cart.map((item) => (item.product.id === productId ? { ...item, ...patch } : item)),
    );
  };

  const removeItem = (productId: string) => {
    onCartChange(cart.filter((item) => item.product.id !== productId));
  };

  const resetCart = () => {
    onCartChange([]);
    setCustomerId(null);
    setDiscount(0);
    setTax(0);
  };

  const openCheckout = () => {
    modals.open({
      title: "Pembayaran",
      size: "md",
      children: (
        <PosCheckoutModal
          storeId={store.id}
          customerId={customerId}
          cart={cart}
          discount={toNumber(discount)}
          tax={toNumber(tax)}
          total={total}
          onSuccess={resetCart}
        />
      ),
    });
  };

  const customerOptions = (customerQuery.data?.data ?? []).map((customer) => ({
    value: customer.id,
    label: customer.phone ? `${customer.name} (${customer.phone})` : customer.name,
  }));

  const canCheckout = cart.length > 0;
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const payButton = (
    <Button
      size="md"
      onClick={openCheckout}
      disabled={!canCheckout}
      leftSection={cart.length === 0 ? <IconShoppingCartOff size={18} /> : undefined}
    >
      Bayar
    </Button>
  );

  return (
    <>
      <Card ref={cardRef} withBorder className={classes.card}>
        <Group justify="space-between" wrap="nowrap">
          <Title order={4}>Keranjang</Title>
          {cart.length > 0 && (
            <Button size="xs" variant="subtle" color="red" onClick={resetCart}>
              Kosongkan
            </Button>
          )}
        </Group>

        <Box className={classes.body}>
          <Select
            label="Pelanggan"
            placeholder="Tanpa pelanggan"
            data={customerOptions}
            value={customerId}
            onChange={setCustomerId}
            searchable
            searchValue={customerSearch}
            onSearchChange={setCustomerSearch}
            clearable
            nothingFoundMessage="Pelanggan tidak ditemukan"
          />

          {cart.length === 0 ? (
            <NoData
              message="Keranjang masih kosong"
              description="Pilih produk di sebelah kiri"
              wrapperProps={{ py: "lg" }}
            />
          ) : (
            <Stack gap="sm">
              {cart.map((item) => (
                <Stack key={item.product.id} gap={4}>
                  <Group justify="space-between" wrap="nowrap" align="flex-start">
                    <Stack gap={0} style={{ minWidth: 0, flex: 1 }}>
                      <Text size="sm" fw={500} lineClamp={1}>
                        {item.product.name}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {formatRupiah(item.product.price)}
                      </Text>
                    </Stack>
                    <Text size="sm" fw={600} style={{ flexShrink: 0 }}>
                      {formatRupiah(lineSubtotal(item))}
                    </Text>
                  </Group>
                  <Group gap="xs" wrap="nowrap" justify="space-between">
                    <NumberInput
                      aria-label="Jumlah"
                      size="xs"
                      w={90}
                      min={1}
                      allowDecimal={false}
                      value={item.qty}
                      onChange={(value) =>
                        updateItem(item.product.id, { qty: Math.max(toNumber(value), 1) })
                      }
                    />
                    <ActionIcon
                      variant="subtle"
                      color="red"
                      aria-label="Hapus item"
                      onClick={() => removeItem(item.product.id)}
                    >
                      <IconTrash size={16} />
                    </ActionIcon>
                  </Group>
                </Stack>
              ))}
            </Stack>
          )}
        </Box>

        <Stack className={classes.footer} gap="md">
          <Divider />

          <Group grow>
            <RupiahInput label="Diskon transaksi" size="xs" value={discount} onChange={setDiscount} />
            <RupiahInput label="Pajak" size="xs" value={tax} onChange={setTax} />
          </Group>

          <Stack gap={2}>
            <Group justify="space-between">
              <Text size="sm" c="dimmed">
                Subtotal
              </Text>
              <Text size="sm">{formatRupiah(subtotal)}</Text>
            </Group>
            <Group justify="space-between">
              <Text fw={600}>Total</Text>
              <Text fw={700} size="xl" c="teal">
                {formatRupiah(total)}
              </Text>
            </Group>
          </Stack>

          {payButton}
        </Stack>
      </Card>

      {cart.length > 0 && (
        <>
          <Box hiddenFrom="md" className={classes.mobileBarSpacer} />
          <Group hiddenFrom="md" className={classes.mobileBar} justify="space-between" wrap="nowrap">
            <Stack gap={0}>
              <Text size="xs" c="dimmed">
                {itemCount} barang
              </Text>
              <Text fw={700} size="lg" c="teal">
                {formatRupiah(total)}
              </Text>
            </Stack>
            {payButton}
          </Group>
        </>
      )}
    </>
  );
}

// Before the sticky card reaches its `top`, it sits lower (below the page title), so its
// max-height must be based on its real distance from the viewport top or the footer is clipped.
function useViewportFitOffset<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const top = Math.max(element.getBoundingClientRect().top, 0);
      element.style.setProperty("--pos-cart-offset", `${top}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return ref;
}
