"use client";

import { modals } from "@mantine/modals";
import { usePostMutation } from "../../../../../_hooks/query/use-post-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Store } from "../../../../../_types/tokoku/store.type";
import BookingResourceForm from "../BookingResourceForm/BookingResourceForm";

type Props = {
  business: Business;
  store: Store;
};

export default function BookingResourceCreateModal({ business, store }: Props) {
  const mutation = usePostMutation({ service: "booking-resource" }, {}, [
    { service: "booking-resource", method: "list" },
  ]);

  const handleSubmit = async (payload: Record<string, unknown>) => {
    const success = await runMutation({
      data: { ...payload, storeId: store.id },
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `${payload.name} berhasil ditambahkan`,
      }),
      notifOnError: { title: "Gagal menambahkan sumber daya" },
    });

    if (success) modals.closeAll();
  };

  return (
    <BookingResourceForm
      business={business}
      store={store}
      loading={mutation.isPending}
      onSubmit={handleSubmit}
      initialValues={{
        name: "",
        type: "PERSON",
        productId: null,
        providerId: null,
        capacity: 1,
        priceOverride: "",
        durationOverride: "",
        isActive: true,
      }}
    />
  );
}
