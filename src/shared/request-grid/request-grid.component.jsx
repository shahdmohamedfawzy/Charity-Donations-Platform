import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { can } from '../../services/role-matrix.service';
import { getRole } from '../../services/authentication.service';
import { PillButton } from '../buttons/buttons.component';
import DetailLines from '../detail-lines/detail-lines.component';
import EmptyView from '../empty-view/empty-view.component';
import { DetailsDialog, ImageDialog, ScheduleDialog, SuccessDialog } from '../dialogs/dialogs.component';
import DonationProgress from '../donation-progress/donation-progress.component';
import ItemCard from '../item-card/item-card.component';
import { getDetails, REQUEST_TYPES } from '../../models/request-types.model';

const NO_DIALOG = { name: null, item: null };

// Shows any mix of requests, with the buttons the signed-in role is allowed to use.
export default function RequestGrid({ items }) {
  const [dialog, setDialog] = useState(NO_DIALOG);
  const role = getRole();

  if (items.length === 0) return <EmptyView />;

  const show = (name, item) => setDialog({ name, item });
  const close = () => setDialog(NO_DIALOG);
  const { name: openDialog, item: selected } = dialog;
  const selectedType = selected && REQUEST_TYPES[selected.kind];

  return (
    <>
      <Grid container spacing={2}>
        {items.map((item) => {
          const { action, summary, details, imageHeight } = REQUEST_TYPES[item.kind];
          const hasQuantity = item.quantity !== undefined;
          return (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <ItemCard
                image={item.image}
                imageHeight={imageHeight}
                title={item.name}
                actions={
                  <>
                    {action && can(role, action.permission) && (
                      // Things with a quantity need a pickup; blood and volunteering do not
                      <PillButton onClick={() => show(hasQuantity ? 'schedule' : 'success', item)}>{action.label}</PillButton>
                    )}
                    {details && <PillButton onClick={() => show('details', item)}>More Information</PillButton>}
                    {item.locationImage && <PillButton onClick={() => show('location', item)}>View Location</PillButton>}
                  </>
                }
              >
                <DetailLines variant="body2" details={getDetails(item, summary)} />
                {hasQuantity && <DonationProgress donated={item.donated} quantity={item.quantity} unit={item.unit} />}
              </ItemCard>
            </Grid>
          );
        })}
      </Grid>

      {openDialog === 'schedule' && (
        <ScheduleDialog
          title={`Donation Process for ${selected.name}`}
          maxQuantity={selected.quantity - selected.donated}
          unit={selected.unit}
          onSubmit={() => show('success', selected)}
          onClose={close}
        />
      )}
      {openDialog === 'details' && (
        <DetailsDialog title={selected.name} details={getDetails(selected, selectedType.details)} onClose={close} />
      )}
      {openDialog === 'location' && (
        <ImageDialog title={`${selected.name} Location`} image={selected.locationImage} onClose={close} />
      )}
      {openDialog === 'success' && (
        <SuccessDialog title={selectedType.action.successTitle} message={selectedType.action.successMessage} onClose={close} />
      )}
    </>
  );
}
