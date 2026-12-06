import React, { useState } from 'react';
import { ActionList, ActionListItem } from '../../shared/action-list/action-list.component';
import { PillButton, SolidButton } from '../../shared/buttons/buttons.component';
import DetailLines from '../../shared/detail-lines/detail-lines.component';
import { ImageDialog, MessageDialog } from '../../shared/dialogs/dialogs.component';
import { accounts as sampleAccounts } from '../../data/accounts';

// Placeholder until applicants' documents are stored on a server
const DOCUMENTS_URL = '/path/to/your/file.pdf';

export default function PendingAccounts() {
  const [accounts, setAccounts] = useState(sampleAccounts);
  const [location, setLocation] = useState(null);
  const [result, setResult] = useState(null);

  const review = ({ id, name }, decision) => {
    setAccounts(accounts.filter((account) => account.id !== id));
    setResult({ title: `Request ${decision}`, message: `${name}'s request was successfully ${decision.toLowerCase()}.` });
  };

  return (
    <>
      <ActionList>
        {accounts.map((account) => (
          <ActionListItem
            key={account.id}
            image={account.image}
            title={account.name}
            actions={
              <>
                {account.locationImage && <PillButton onClick={() => setLocation(account)}>Location</PillButton>}
                <SolidButton component="a" href={DOCUMENTS_URL} download>Download files</SolidButton>
                <PillButton onClick={() => review(account, 'Accepted')}>Accept</PillButton>
                <PillButton onClick={() => review(account, 'Rejected')}>Reject</PillButton>
              </>
            }
          >
            <DetailLines variant="body2" details={[['Section', account.section], ...account.details]} />
          </ActionListItem>
        ))}
      </ActionList>
      {location && (
        <ImageDialog title={`${location.name} Location`} image={location.locationImage} onClose={() => setLocation(null)} />
      )}
      {result && <MessageDialog {...result} onClose={() => setResult(null)} />}
    </>
  );
}
