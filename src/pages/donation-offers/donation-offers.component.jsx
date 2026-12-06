import React, { useState } from 'react';
import { Typography } from '@mui/material';
import { ActionList, ActionListItem } from '../../shared/action-list/action-list.component';
import { PillButton } from '../../shared/buttons/buttons.component';
import { MessageDialog, ScheduleDialog } from '../../shared/dialogs/dialogs.component';
import PostDetailsDialog from '../../shared/post-details-dialog/post-details-dialog.component';
import { donationOffers } from '../../data/posts';

// Offers start without a status, become "accepted", then "scheduled" once a drop-off time is set.
export default function DonationOffers() {
  const [offers, setOffers] = useState(donationOffers);
  const [viewing, setViewing] = useState(null);
  const [schedulingId, setSchedulingId] = useState(null);
  const [result, setResult] = useState(null);

  const setStatus = (id, status) =>
    setOffers((current) => current.map((offer) => (offer.id === id ? { ...offer, status } : offer)));

  const accept = ({ id, donor }) => {
    setStatus(id, 'accepted');
    setResult({ title: 'Request Accepted', message: `${donor}'s offer was successfully accepted.` });
  };

  const reject = ({ id, donor }) => {
    setOffers(offers.filter((offer) => offer.id !== id));
    setResult({ title: 'Request Rejected', message: `${donor}'s offer was successfully rejected.` });
  };

  return (
    <>
      <ActionList>
        {offers.map((offer) => (
          <ActionListItem
            key={offer.id}
            title={`${offer.donor} wants to fulfill post with id: ${offer.id}`}
            actions={
              <>
                <PillButton onClick={() => setViewing(offer.post)}>View Post Details</PillButton>
                {!offer.status && <PillButton onClick={() => accept(offer)}>Accept</PillButton>}
                {!offer.status && <PillButton onClick={() => reject(offer)}>Reject</PillButton>}
                {offer.status === 'accepted' && (
                  <PillButton onClick={() => setSchedulingId(offer.id)}>Schedule Dropoff</PillButton>
                )}
                {offer.status === 'scheduled' && <Typography>Dropoff Time Confirmed</Typography>}
              </>
            }
          />
        ))}
      </ActionList>
      {viewing && <PostDetailsDialog post={viewing} onClose={() => setViewing(null)} />}
      {schedulingId && (
        <ScheduleDialog
          title="Choose Dropoff Time"
          dateLabel="Select dropoff date and time"
          submitLabel="Confirm Dropoff"
          askTransport={false}
          onSubmit={() => { setStatus(schedulingId, 'scheduled'); setSchedulingId(null); }}
          onClose={() => setSchedulingId(null)}
        />
      )}
      {result && <MessageDialog {...result} onClose={() => setResult(null)} />}
    </>
  );
}
