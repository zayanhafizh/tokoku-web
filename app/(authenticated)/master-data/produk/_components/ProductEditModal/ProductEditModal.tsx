"use client";

import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Product } from "../../../../../_types/tokoku/product.type";
import { toNumber } from "../../../../../_helpers/number.helper";
import ProductForm from "../ProductForm/ProductForm";

type Props = {
  item: Product;
  business: Business;
};

export default function ProductEditModal({ item, business }: Props) {
  const mutation = usePatchMutation(item.id, { service: "product" }, {}, [
    { service: "product", method: "list" },
  ]);

  const handleSubmit = async (payload: Record<string, unknown>) => {
    const success = await runMutation({
      data: payload,
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Produk ${payload.name} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui produk" },
    });

    if (success) modals.closeAll();
  };

  return (
    <ProductForm
      business={business}
      loading={mutation.isPending}
      onSubmit={handleSubmit}
      initialValues={{
        sku: item.sku,
        name: item.name,
        type: item.type,
        categoryId: item.categoryId,
        pricingUnit: item.pricingUnit,
        price: toNumber(item.price),
        costPrice: toNumber(item.costPrice),
        unit: item.unit ?? "",
        durationMinutes: item.durationMinutes ?? "",
        trackStock: item.trackStock,
      }}
    />
  );
}
