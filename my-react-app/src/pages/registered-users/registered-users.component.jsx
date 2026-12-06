import React, { useState } from 'react';
import { Box } from '@mui/material';
import { ActionList, ActionListItem } from '../components/common/ActionList';
import { PillButton } from '../components/common/Buttons';
import DetailLines from '../components/common/DetailLines';
import { DetailsDialog, MessageDialog } from '../components/dialogs';
import FilterPanel from '../components/filters/FilterPanel';
import { useItemFilters } from '../components/filters/useItemFilters';
import BrowseLayout from '../components/layout/BrowseLayout';
import { accounts as sampleAccounts } from '../data/accounts';

export default function RegisteredUsers() {
  const [accounts, setAccounts] = useState(sampleAccounts);
  const [viewing, setViewing] = useState(null);
  const [deletedName, setDeletedName] = useState(null);
  const { search, setSearch, results, ...filterProps } = useItemFilters(accounts, 'name');

  const remove = ({ id, name }) => {
    setAccounts(accounts.filter((account) => account.id !== id));
    setDeletedName(name);
  };

  return (
    <Box>
      <BrowseLayout
        search={search}
        onSearch={setSearch}
        placeholder="Search By Name...."
        sidebar={<FilterPanel items={sampleAccounts} fields={[{ key: 'section', label: 'Section' }]} {...filterProps} />}
      >
        <ActionList>
          {results.map((account) => (
            <ActionListItem
              key={account.id}
              image={account.image}
              title={account.name}
              actions={
                <>
                  <PillButton onClick={() => setViewing(account)}>Details</PillButton>
                  <PillButton onClick={() => remove(account)}>Delete</PillButton>
                </>
              }
            >
              <DetailLines variant="body2" details={[['Section', account.section]]} />
              {account.totalLabel}
            </ActionListItem>
          ))}
        </ActionList>
      </BrowseLayout>
      {viewing && <DetailsDialog title={viewing.name} details={viewing.details} onClose={() => setViewing(null)} />}
      {deletedName && (
        <MessageDialog
          title="Account Deleted"
          message={`${deletedName}'s account was successfully deleted.`}
          onClose={() => setDeletedName(null)}
        />
      )}
    </Box>
  );
}
