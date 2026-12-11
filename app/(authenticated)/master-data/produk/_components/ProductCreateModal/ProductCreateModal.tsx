"use client";

import { modals } from "@mantine/modals";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { Business } from "../../../../../_types/tokoku/business.type";
import ProductForm from "../ProductForm/ProductForm";

type Props = {
  business: Business;
};

export default function ProductCreateModal({ business }: Props) {
  const mutation = usePostMutation({ service: "product" }, {}, [
    { service: "product", method: "list" },
  ]);

  const handleSubmit = async (payload: Record<string, unknown>) => {
    const success = await runMutation({
      data: { ...payload, businessId: business.id },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `Produk ${payload.name} berhasil ditambahkan`,
      }),
      notifOnError: { title: "Gagal menambahkan produk" },
    });

    if (success) modals.closeAll();
  };

  return (
    <ProductForm
      business={business}
      loading={mutation.isPending}
      onSubmit={handleSubmit}
      initialValues={{
        sku: "",
        name: "",
        type: business.businessType === "SERVICE" ? "SERVICE" : "GOODS",
        categoryId: null,
        pricingUnit: "PER_ITEM",
        price: "",
        costPrice: "",
        unit: "",
        durationMinutes: "",
        trackStock: business.enableStock,
      }}
    />
  );
}
