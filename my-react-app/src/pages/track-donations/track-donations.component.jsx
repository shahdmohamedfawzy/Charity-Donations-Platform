import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { PillButton } from '../../shared/buttons/buttons.component';
import DetailLines from '../../shared/detail-lines/detail-lines.component';
import EmptyView from '../../shared/empty-view/empty-view.component';
import { MessageDialog, ScheduleDialog } from '../../shared/dialogs/dialogs.component';
import { useItemFilters } from '../../shared/filter-panel/use-item-filters';
import BrowseLayout from '../../shared/browse-layout/browse-layout.component';
import ItemCard from '../../shared/item-card/item-card.component';
import { trackedDonations } from '../../data/tracked-donations';

export default function TrackDonations() {
  const { search, setSearch, results } = useItemFilters(trackedDonations, 'name');
  const [rescheduling, setRescheduling] = useState(null);
  const [rescheduled, setRescheduled] = useState(null);

  const handleSubmit = ({ date }) => {
    setRescheduled(`${rescheduling.name}: ${date.format('D MMM YYYY, h:mm A')}`);
    setRescheduling(null);
  };

  return (
    <BrowseLayout search={search} onSearch={setSearch} placeholder="Search by your donation name....">
      {results.length === 0 && <EmptyView />}
      <Grid container spacing={2}>
        {results.map((donation) => (
          <Grid item xs={12} sm={6} md={4} key={donation.id}>
            <ItemCard
              image={donation.image}
              title={donation.name}
              actions={
                <>
                  <PillButton onClick={() => setRescheduling(donation)}>Reschedule</PillButton>
                  {/* There is no chat yet, so this opens the same form */}
                  <PillButton onClick={() => setRescheduling(donation)}>Chat with the driver</PillButton>
                </>
              }
            >
              {donation.message}
              <DetailLines variant="body2" details={[['ETA', donation.eta]]} />
            </ItemCard>
          </Grid>
        ))}
      </Grid>
      {rescheduling && (
        <ScheduleDialog
          title={`Reschedule pickup for ${rescheduling.name}`}
          onSubmit={handleSubmit}
          onClose={() => setRescheduling(null)}
        />
      )}
      {rescheduled && (
        <MessageDialog title="Pickup Rescheduled" message={rescheduled} onClose={() => setRescheduled(null)} />
      )}
    </BrowseLayout>
  );
}
