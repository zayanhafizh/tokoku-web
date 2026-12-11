"use client";

import { modals } from "@mantine/modals";
import { usePatchMutation } from "../../../../../_hooks/query/use-patch-mutation";
import { runMutation } from "../../../../../_libs/mutation";
import { BookingResource } from "../../../../../_types/tokoku/booking-resource.type";
import { Business } from "../../../../../_types/tokoku/business.type";
import { Store } from "../../../../../_types/tokoku/store.type";
import { toNumber } from "../../../../../_helpers/number.helper";
import BookingResourceForm from "../BookingResourceForm/BookingResourceForm";

type Props = {
  item: BookingResource;
  business: Business;
  store: Store;
};

export default function BookingResourceEditModal({ item, business, store }: Props) {
  const mutation = usePatchMutation(item.id, { service: "booking-resource" }, {}, [
    { service: "booking-resource", method: "list" },
  ]);

  const handleSubmit = async (payload: Record<string, unknown>) => {
    const success = await runMutation({
      data: payload,
      mutation,
      notifOnSuccess: () => ({
        title: "Berhasil",
        message: `${payload.name} berhasil diperbarui`,
      }),
      notifOnError: { title: "Gagal memperbarui sumber daya" },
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
        name: item.name,
        type: item.type,
        productId: item.productId,
        providerId: item.providerId,
        capacity: item.capacity,
        priceOverride: item.priceOverride === null ? "" : toNumber(item.priceOverride),
        durationOverride: item.durationOverride ?? "",
        isActive: item.isActive,
      }}
    />
  );
}
