import React, { useState } from 'react';
import { Box } from '@mui/material';
import { ActionList, ActionListItem } from '../../shared/action-list/action-list.component';
import { PillButton } from '../../shared/buttons/buttons.component';
import DetailLines from '../../shared/detail-lines/detail-lines.component';
import { DetailsDialog, MessageDialog } from '../../shared/dialogs/dialogs.component';
import FilterPanel from '../../shared/filter-panel/filter-panel.component';
import { useItemFilters } from '../../shared/filter-panel/use-item-filters';
import BrowseLayout from '../../shared/browse-layout/browse-layout.component';
import { accounts as sampleAccounts } from '../../data/accounts';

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
